#!/usr/bin/env node
/**
 * Generate src/data/campaign.js — the frontend campaign bundle.
 *
 * Source of truth: the Phase 3 data in phase3/ (vendored, unmodified).
 * The bundle carries ONLY the fields the runtime needs (not verification
 * receipts, difficulty scores or design intent), so the browser stays lean.
 *
 * Run:  node tools/generate-campaign-bundle.mjs
 * Test: tests/campaign-loader.test.js verifies the bundle matches the source.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PHASE3 = join(ROOT, 'phase3');
const OUT = join(ROOT, 'src', 'data', 'campaign.js');

const read = (p) => JSON.parse(readFileSync(p, 'utf8'));

function loadLevel(path) {
  const raw = read(path);
  return {
    id: raw.id,
    levelNumber: raw.levelNumber,
    chapterId: raw.chapterId,
    slotInChapter: raw.slotInChapter,
    title: raw.title,
    role: raw.role,
    board: { rows: 8, cols: 8, initialGrid: raw.board.initialGrid },
    tray: {
      size: raw.tray.size,
      determinism: raw.tray.determinism,
      order: raw.tray.order,
      pieceSequence: raw.tray.pieceSequence,
    },
    objective: {
      type: raw.objective.type,
      target: raw.objective.target,
      ...(raw.objective.lines !== undefined ? { lines: raw.objective.lines } : {}),
      ...(raw.objective.times !== undefined ? { times: raw.objective.times } : {}),
      ...(raw.objective.zones !== undefined ? { zones: raw.objective.zones } : {}),
    },
    limits: { maxPieces: raw.limits.maxPieces, topOutFails: raw.limits.topOutFails !== false },
    stars: {
      metric: raw.stars.metric,
      direction: raw.stars.direction,
      basis: raw.stars.basis,
      tiers: raw.stars.tiers.map((t) => ({ stars: t.stars, threshold: t.threshold })),
    },
    ux: raw.ux || {},
  };
}

// ---- load pieces ----
const piecesReg = read(join(PHASE3, 'registry', 'pieces.json'));
const PIECES = {};
for (const [id, p] of Object.entries(piecesReg.pieces)) {
  PIECES[id] = {
    cells: p.cells.map(([r, c]) => [c, r]), // canonical (col, row) -> JS [dx, dy]
    height: p.height,
    width: p.width,
    size: p.size,
    family: p.family,
    awkwardness: p.awkwardness,
  };
}
const PIECE_SETS = {};
for (const [setId, ids] of Object.entries(piecesReg.sets)) {
  PIECE_SETS[setId] = ids.slice();
}

const KNOWN_TYPES = new Set([
  'CLEAR_LINES', 'CLEAR_ROWS', 'CLEAR_COLS', 'EXACT_LINES', 'PERFECT_CLEAR',
  'COMBO_DEPTH', 'MULTI_LINE_SINGLE_MOVE', 'SURVIVE_PIECES', 'ZONE_CLEAR',
  'KEEP_ZONE_EMPTY',
]);

// ---- load levels ----
const chapterFiles = readdirSync(join(PHASE3, 'data', 'levels')).sort();
const LEVELS = [];
for (const ch of chapterFiles) {
  const dir = join(PHASE3, 'data', 'levels', ch);
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith('.json')) continue;
    const level = loadLevel(join(dir, f));
    // fail loudly on anything the runtime cannot honor
    if (!KNOWN_TYPES.has(level.objective.type)) throw new Error(`${level.id}: unknown objective ${level.objective.type}`);
    for (const pid of level.tray.pieceSequence)
      if (!PIECES[pid]) throw new Error(`${level.id}: unknown piece ${pid}`);
    if (level.tray.pieceSequence.length < level.limits.maxPieces)
      throw new Error(`${level.id}: sequence shorter than budget`);
    if (level.board.initialGrid.length !== 8 || level.board.initialGrid.some((r) => r.length !== 8))
      throw new Error(`${level.id}: grid must be 8x8`);
    LEVELS.push(level);
  }
}
LEVELS.sort((a, b) => a.levelNumber - b.levelNumber);

if (LEVELS.length !== 200) throw new Error(`expected 200 levels, got ${LEVELS.length}`);

const ids = new Set(LEVELS.map((l) => l.id));
if (ids.size !== LEVELS.length) throw new Error('duplicate level ids');

// strict tier nesting check
for (const l of LEVELS) {
  const tiers = l.stars.tiers;
  const thr = tiers.map((t) => t.threshold);
  if (l.stars.direction === 'lowerIsBetter') {
    if (!(thr[0] > thr[1] && thr[1] > thr[2])) throw new Error(`${l.id}: tiers not nested`);
  } else {
    if (!(thr[0] < thr[1] && thr[1] < thr[2])) throw new Error(`${l.id}: tiers not nested`);
  }
}

// ---- campaign meta ----
const campaign = read(join(PHASE3, 'data', 'campaign.json'));
const CHAPTERS = campaign.chapters.map((ch) => ({
  id: ch.id,
  number: ch.number,
  name: ch.name,
  accent: ch.accent,
  focus: ch.focus,
  blurb: ch.blurb,
  levelIds: ch.levelIds.slice(),
  unlock: {
    requiresChapter: ch.unlock?.requiresChapter ?? null,
    requiresBoss: ch.unlock?.requiresBoss ?? null,
    minStars: ch.unlock?.minStars ?? 0,
  },
}));

const meta = {
  id: campaign.campaignId,
  title: campaign.title,
  starsAvailable: campaign.starsAvailable,
  boardSize: campaign.boardSize,
  pieceSetId: campaign.pieceSetId,
  levelCount: LEVELS.length,
  chapterCount: CHAPTERS.length,
};

// ---- emit ----
const header = `// GENERATED FILE — do not edit by hand.
// Source of truth: phase3/data/ + phase3/registry/ (vendored Phase 3 branch).
// Regenerate:  node tools/generate-campaign-bundle.mjs
// Fidelity:    tests/campaign-loader.test.js asserts this file matches the source.

`;

const body = `export const CAMPAIGN = ${JSON.stringify(meta, null, 2)};

export const CHAPTERS = ${JSON.stringify(CHAPTERS, null, 2)};

export const LEVELS = ${JSON.stringify(LEVELS, null, 2)};

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l]));

export const PIECES = ${JSON.stringify(PIECES, null, 2)};

export const PIECE_SETS = ${JSON.stringify(PIECE_SETS, null, 2)};

`;

const footer = `
/** Look up a loaded level by id. Throws if not found. */
export function getLevel(id) {
  const l = LEVEL_BY_ID[id];
  if (!l) throw new Error('unknown campaign level: ' + id);
  return l;
}

/** Chapter record by id. Throws if not found. */
export function getChapter(id) {
  const c = CHAPTERS.find((ch) => ch.id === id);
  if (!c) throw new Error('unknown chapter: ' + id);
  return c;
}

/** The next level in campaign order (null at the end of the campaign). */
export function nextLevelId(id) {
  const idx = LEVELS.findIndex((l) => l.id === id);
  if (idx < 0 || idx >= LEVELS.length - 1) return null;
  return LEVELS[idx + 1].id;
}

/** All levels of a chapter, in order. */
export function levelsForChapter(chapterId) {
  return LEVELS.filter((l) => l.chapterId === chapterId);
}

/** The chapter a level belongs to. */
export function chapterForLevel(id) {
  const l = getLevel(id);
  return getChapter(l.chapterId);
}

/** Piece cells for a piece id, as [[dx, dy], ...] (prebuilt, origin top-left). */
export function pieceCells(pieceId) {
  const p = PIECES[pieceId];
  if (!p) throw new Error('unknown piece: ' + pieceId);
  return p.cells;
}

/** True if a level id is a campaign id (chNN-lNN). */
export function isCampaignId(id) {
  return typeof id === 'string' && /^ch(0[1-9]|10)-l(0[1-9]|1[0-9]|20)$/.test(id);
}
`;

writeFileSync(OUT, header + body + footer);
const size = (Buffer.byteLength(header + body + footer) / 1024).toFixed(1);
console.log(`bundle written: ${OUT} (${size} KB, ${LEVELS.length} levels, ${Object.keys(PIECES).length} pieces)`);
