// BLOCKVERSE — local save system (localStorage).
// The game is fully playable offline; Supabase syncs on top of this when
// configured (see services/supabase.js).

const KEY = 'blockverse_save_v1';

const DEFAULT_SAVE = {
  version: 2,
  profile: { name: 'Player', coins: 250 },
  classicBest: 0,
  classicGames: 0,
  levelProgress: {}, // legacy Adventure levels: levelId (1-10) -> { stars, bestScore }
  campaign: { levelProgress: {} }, // Phase 3 campaign: levelId ('chNN-lNN') -> { stars, completedAt }
  settings: { sound: true, music: false, haptics: true },
  lastPlayed: null,
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw);
    // Shallow-merge over defaults so new fields never break old saves.
    return {
      ...structuredClone(DEFAULT_SAVE),
      ...parsed,
      // Always report the current save schema version after migration.
      version: DEFAULT_SAVE.version,
      profile: { ...DEFAULT_SAVE.profile, ...(parsed.profile || {}) },
      settings: { ...DEFAULT_SAVE.settings, ...(parsed.settings || {}) },
      levelProgress: parsed.levelProgress || {},
      // Campaign progress lives in its own namespace so the legacy Adventure
      // save is preserved verbatim and the identifiers never collide.
      campaign: {
        levelProgress: parsed?.campaign?.levelProgress || {},
      },
    };
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function persistSave(save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    // Storage full / private mode — game continues in-memory.
  }
}

export function resetSave() {
  try { localStorage.removeItem(KEY); } catch { /* noop */ }
}

/** Highest unlocked level id (level 1 is always unlocked). */
export function highestUnlocked(save) {
  let max = 1;
  for (const id of Object.keys(save.levelProgress)) {
    const n = Number(id);
    if (n + 1 > max) max = n + 1;
  }
  return max;
}

export function isLevelUnlocked(save, levelId) {
  return levelId <= highestUnlocked(save);
}

export function totalStars(save) {
  return Object.values(save.levelProgress).reduce((s, p) => s + (p.stars || 0), 0);
}

/**
 * Record a completed campaign level. Keeps the best (max) stars earned.
 * Returns { reward, firstTime } so the caller can reward coins.
 */
export function recordCampaignLevel(save, levelId, stars) {
  if (!save.campaign) save.campaign = { levelProgress: {} };
  const prev = save.campaign.levelProgress[levelId];
  const firstTime = !prev;
  const best = Math.max(prev?.stars || 0, stars);
  save.campaign.levelProgress[levelId] = { stars: best, completedAt: Date.now() };
  return { firstTime, best };
}

/** Total campaign stars (sum over campaign levels). */
export function totalCampaignSaveStars(save) {
  return Object.values(save?.campaign?.levelProgress || {})
    .reduce((sum, p) => sum + (p?.stars || 0), 0);
}
