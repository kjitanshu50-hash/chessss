// BLOCKVERSE — Supabase integration.
// Uses ONLY the publishable (anon) key — never the service-role key.
// If env vars are missing, the game silently runs in local-only mode.

import { createClient } from '@supabase/supabase-js';

// import.meta.env exists under Vite; in a plain Node/test runtime it does
// not, so fall back to an empty object (local-only mode).
const env = import.meta.env || {};
const URL = env.VITE_SUPABASE_URL;
const ANON_KEY = env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(URL && ANON_KEY);

let client = null;
let userPromise = null;

export function getSupabase() {
  if (!supabaseConfigured) return null;
  if (!client) {
    client = createClient(URL, ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

/**
 * Ensure we have a signed-in user (anonymous sign-in for Phase 1).
 * Resolves to the user or null when offline / not configured.
 */
export function ensureUser() {
  const sb = getSupabase();
  if (!sb) return Promise.resolve(null);
  if (!userPromise) {
    userPromise = (async () => {
      try {
        const { data } = await sb.auth.getSession();
        if (data.session?.user) return data.session.user;
        const { data: anon, error } = await sb.auth.signInAnonymously();
        if (error) return null;
        return anon.user;
      } catch {
        return null;
      }
    })();
  }
  return userPromise;
}

/** Push a finished Classic game score. */
export async function pushClassicScore(score, linesCleared, maxCombo) {
  const sb = getSupabase();
  const user = await ensureUser();
  if (!sb || !user) return;
  try {
    await sb.from('classic_scores').insert({
      user_id: user.id,
      score,
      lines_cleared: linesCleared,
      max_combo: maxCombo,
    });
  } catch { /* offline — local save already has it */ }
}

/** Push Adventure level completion (keeps best stars/score). */
export async function pushLevelProgress(levelId, stars, bestScore) {
  const sb = getSupabase();
  const user = await ensureUser();
  if (!sb || !user) return;
  try {
    const { data: existing } = await sb
      .from('level_progress')
      .select('stars, best_score')
      .eq('user_id', user.id)
      .eq('level_id', levelId)
      .maybeSingle();
    if (existing) {
      await sb.from('level_progress').update({
        stars: Math.max(existing.stars, stars),
        best_score: Math.max(existing.best_score, bestScore),
        completed_at: new Date().toISOString(),
      }).eq('user_id', user.id).eq('level_id', levelId);
    } else {
      await sb.from('level_progress').insert({
        user_id: user.id, level_id: levelId, stars, best_score: bestScore,
      });
    }
  } catch { /* offline */ }
}

/** Pull cloud progress and merge into the local save (best wins). */
export async function pullProgress(save) {
  const sb = getSupabase();
  const user = await ensureUser();
  if (!sb || !user) return save;
  try {
    const { data } = await sb
      .from('level_progress')
      .select('level_id, stars, best_score')
      .eq('user_id', user.id);
    if (data) {
      for (const row of data) {
        const local = save.levelProgress[row.level_id];
        if (!local || row.stars > local.stars) {
          save.levelProgress[row.level_id] = {
            stars: row.stars,
            bestScore: Math.max(row.best_score, local?.bestScore || 0),
          };
        }
      }
    }
    const { data: scores } = await sb
      .from('classic_scores')
      .select('score')
      .eq('user_id', user.id)
      .order('score', { ascending: false })
      .limit(1);
    if (scores?.length) {
      save.classicBest = Math.max(save.classicBest, scores[0].score);
    }
  } catch { /* offline */ }
  return save;
}

/** Top-100 Classic leaderboard (real data only — empty when nobody played). */
export async function fetchLeaderboard() {
  const sb = getSupabase();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from('leaderboard')
      .select('display_name, best_score, games_played')
      .order('best_score', { ascending: false })
      .limit(100);
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}
