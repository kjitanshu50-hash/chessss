// BLOCKVERSE — local save system (localStorage).
// The game is fully playable offline; Supabase syncs on top of this when
// configured (see services/supabase.js).

const KEY = 'blockverse_save_v1';

const DEFAULT_SAVE = {
  version: 1,
  profile: { name: 'Player', coins: 250 },
  classicBest: 0,
  classicGames: 0,
  levelProgress: {}, // levelId -> { stars, bestScore }
  settings: { sound: true, music: true, haptics: true },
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
      profile: { ...DEFAULT_SAVE.profile, ...(parsed.profile || {}) },
      settings: { ...DEFAULT_SAVE.settings, ...(parsed.settings || {}) },
      levelProgress: parsed.levelProgress || {},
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
