// BLOCKVERSE — Phase 3 campaign runtime (pure logic, no DOM/scene/audio).
//
// Everything here is objective/tracking logic, mirrored from the vendored
// Phase 3 Python (tools/bvlib/objectives.py + grid.py), so the same 200 levels
// and 200 solution witnesses are interpreted identically in the browser and
// under `node --test`. The controller drives the scene through this module.
//
// Board: rows × cols grid of 0 (empty) or 1 (occupied/filled) — same semantics
// as the vendored tools/grid.js (8x8). Cell coordinates are [x, y] = [col, row]
// everywhere in this codebase; the Phase 3 JSON stores grids as 8 strings and
// zones as [[row, col], ...] — see gridStringsToBoard / zonesToCells.

import {
  CAMPAIGN, LEVELS, LEVEL_BY_ID, PIECES, CHAPTERS, getLevel, getChapter, nextLevelId,
} from '../data/campaign.js';

/* ------------------------------------------------------------------ */
/* Data helpers                                                        */
/* ------------------------------------------------------------------ */

/** 8 rows of '0'/'1' strings -> 2D grid of 0/1 ([x, y] indexing by caller). */
export function gridStringsToBoard(gridStrings) {
  if (!Array.isArray(gridStrings) || gridStrings.length !== 8) {
    throw new Error('initialGrid must have 8 rows');
  }
  return gridStrings.map((row) => {
    if (typeof row !== 'string' || row.length !== 8 || !/^[01]{8}$/.test(row)) {
      throw new Error('initialGrid rows must be 8 characters of 0/1');
    }
    const out = [];
    for (let x = 0; x < 8; x++) out.push(row[x] === '1' ? 1 : 0);
    return out;
  });
}

/** Set of zone cells as [x, y] pairs (zone cells are [[row,col], ...]). */
export function zonesToCells(zones) {
  if (!zones) return [];
  const out = [];
  for (const zone of zones) {
    for (const [row, col] of zone) {
      if (typeof row !== 'number' || typeof col !== 'number' || row < 0 || row > 7 || col < 0 || col > 7) {
        throw new Error(`zone cell out of range: [${row}, ${col}]`);
      }
      out.push([col, row]);
    }
  }
  return out;
}

export function isValidZone(zones) {
  return zones?.length > 0 && zones.every((z) => Array.isArray(z) && z.length >= 1);
}

/**
 * Validate a loaded level and return it normalized. Throws loudly — never
 * guesses (schema errors must not silently become playable-but-wrong games).
 */
export function materializeLevel(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('level must be an object');
  if (!/^ch(0[1-9]|10)-l(0[1-9]|1[0-9]|20)$/.test(raw.id ?? '')) throw new Error(`bad level id: ${raw?.id}`);
  const grid = gridStringsToBoard(raw.board?.initialGrid);
  const fullLine = hasCompleteLine(grid);
  if (fullLine) throw new Error(`${raw.id} starts with a complete line (data corrupt)`);
  const objective = raw.objective;
  const zones = zonesToCells(objective?.zones);
  // zone objective sanity
  if (objective.type === 'ZONE_CLEAR' || objective.type === 'KEEP_ZONE_EMPTY') {
    if (!isValidZone(objective.zones)) throw new Error(`${raw.id}: zone objective missing zones`);
    if (zones.length > 12) throw new Error(`${raw.id}: too many zone cells`);
    if (objective.type === 'ZONE_CLEAR') {
      for (const [x, y] of zones) {
        if (grid[y][x] !== 1) throw new Error(`${raw.id}: ZONE_CLEAR zone cell (${x},${y}) not filled at start`);
      }
    } else {
      for (const [x, y] of zones) {
        if (grid[y][x] !== 0) throw new Error(`${raw.id}: KEEP_ZONE_EMPTY zone cell (${x},${y}) filled at start`);
      }
    }
  }
  for (const pid of raw.tray.pieceSequence) {
    if (!PIECES[pid]) throw new Error(`${raw.id}: unknown piece ${pid}`);
  }
  if (raw.tray.pieceSequence.length < raw.limits.maxPieces) {
    throw new Error(`${raw.id}: piece sequence shorter than budget (${raw.tray.pieceSequence.length} < ${raw.limits.maxPieces})`);
  }
  // pieceShapeObjects: [{ shape: { cells: [[dx,dy]...] }, colour }] — helpers,
  // not per-instance copies (shared refs are safe — never mutated).
  return {
    id: raw.id,
    levelNumber: raw.levelNumber,
    chapterId: raw.chapterId,
    slotInChapter: raw.slotInChapter,
    title: raw.title,
    role: raw.role,
    grid,
    gridStrings: raw.board.initialGrid,
    objective: {
      type: objective.type,
      target: objective.target,
      lines: objective.lines ?? null,
      times: objective.times ?? null,
      zones, // [[x, y], ...] flattened
    },
    sequence: raw.tray.pieceSequence.slice(),
    maxPieces: raw.limits.maxPieces,
    topOutFails: raw.limits.topOutFails !== false,
    stars: raw.stars,
    ux: raw.ux || {},
    chapter: getChapter(raw.chapterId),
  };
}

/** Load + validate a campaign level by id. */
export function loadLevel(id) {
  return materializeLevel(getLevel(id));
}

/** True if `grid` contains a full row or full column. */
export function hasCompleteLine(grid) {
  for (let y = 0; y < 8; y++) {
    if (grid[y].every((c) => c === 1)) return true;
  }
  for (let x = 0; x < 8; x++) {
    let full = true;
    for (let y = 0; y < 8; y++) if (grid[y][x] !== 1) { full = false; break; }
    if (full) return true;
  }
  return false;
}

/** Initial grid cells count (for diagnostics). */
export function filledCount(grid) {
  return grid.reduce((n, row) => n + row.reduce((m, c) => m + (c === 1 ? 1 : 0), 0), 0);
}

/* ------------------------------------------------------------------ */
/* Progress + objective rules (mirror Phase 3 tools/bvlib/objectives.py) */
/* ------------------------------------------------------------------ */

export function initProgress() {
  return {
    piecesPlaced: 0,
    linesCleared: 0,
    rowsCleared: 0,
    colsCleared: 0,
    curCombo: 0,        // consecutive placements that each cleared >= 1 line
    maxCombo: 0,
    perfectClears: 0,   // count of empty board after a placement
    multiLineEvents: [], // lines cleared per placement (only placements with lines)
    zoneCleared: new Set(), // serialized as array in state
    zoneViolations: 0,
    toppedOut: false,
  };
}

/**
 * A complete occupancy board is `board[y][x]` (rows of 8) of 0/1.
 * `placement` is:
 *   { cells: [[x, y], ...], lines: 0, rows: [], cols: [], boardAfterEmpty: bool,
 *     zoneRemoved: [x, y][] | null }
 * Returns a NEW progress (immutable-style copy; the controller re-renders from
 * the returned state).
 */
export function applyPlacement(progress, objective, placement) {
  const p = { ...progress, multiLineEvents: [...progress.multiLineEvents], zoneCleared: new Set(progress.zoneCleared) };
  p.piecesPlaced += 1;

  // KEEP_ZONE_EMPTY: any placement that fills a zone cell is a violation.
  if (objective.type === 'KEEP_ZONE_EMPTY') {
    for (const [x, y] of placement.cells) {
      // zone membership (we flatten to x,y pairs in the materialized level)
      if (objective.zones.some(([zx, zy]) => zx === x && zy === y)) {
        p.zoneViolations += 1;
        break;
      }
    }
  }

  if (placement.lines > 0) {
    p.curCombo += 1;
    p.maxCombo = Math.max(p.maxCombo, p.curCombo);
    p.linesCleared += placement.lines;
    p.rowsCleared += placement.rows.length;
    p.colsCleared += placement.cols.length;
    p.multiLineEvents.push(placement.lines);

    if (objective.zones.length && placement.zoneRemoved) {
      for (const [x, y] of placement.zoneRemoved) {
        if (objective.zones.some(([zx, zy]) => zx === x && zy === y)) {
          p.zoneCleared.add(`${x},${y}`);
        }
      }
    }
  } else {
    p.curCombo = 0;
  }

  if (placement.boardAfterEmpty) p.perfectClears += 1;
  return p;
}

/**
 * Zone cells removed by a clear that empties `rows`+`cols` (zone cells that
 * were occupied BEFORE the clear). Matches the Python zone_cleared_after.
 */
export function zoneRemovedByClear(boardBefore, rows, cols, zones) {
  const out = [];
  if (!zones.length) return out;
  const zoneSet = new Set(zones.map(([x, y]) => `${x},${y}`));
  const isOccupied = (c) => c !== 0 && c !== null && c !== undefined && c !== false;
  for (const y of rows) {
    for (let x = 0; x < 8; x++) {
      if (isOccupied(boardBefore[y][x]) && zoneSet.has(`${x},${y}`)) out.push([x, y]);
    }
  }
  for (const x of cols) {
    for (let y = 0; y < 8; y++) {
      if (isOccupied(boardBefore[y][x]) && zoneSet.has(`${x},${y}`)) out.push([x, y]);
    }
  }
  return out;
}

/** Objectives complete? Mirrors objectives.is_complete. */
export function isComplete(objective, p) {
  switch (objective.type) {
    case 'CLEAR_LINES': return p.linesCleared >= objective.target;
    case 'CLEAR_ROWS': return p.rowsCleared >= objective.target;
    case 'CLEAR_COLS': return p.colsCleared >= objective.target;
    case 'EXACT_LINES': return p.linesCleared === objective.target;
    case 'PERFECT_CLEAR': return p.perfectClears >= objective.target;
    case 'COMBO_DEPTH': return p.maxCombo >= objective.target;
    case 'MULTI_LINE_SINGLE_MOVE': {
      const need = objective.lines ?? 2;
      const times = objective.times ?? 1;
      return p.multiLineEvents.filter((n) => n >= need).length >= times;
    }
    case 'SURVIVE_PIECES': return p.piecesPlaced >= objective.target;
    case 'ZONE_CLEAR':
      if (objective.zones.length === 0) return false;
      for (const [x, y] of objective.zones) {
        if (!p.zoneCleared.has(`${x},${y}`)) return false;
      }
      return true;
    case 'KEEP_ZONE_EMPTY': return p.piecesPlaced >= objective.target;
    default: throw new Error(`objective type not completable: ${objective.type}`);
  }
}

/** Objective failed? Mirrors objectives.is_failed. */
export function isFailed(objective, p) {
  if (p.toppedOut) return true;
  if (objective.type === 'KEEP_ZONE_EMPTY' && p.zoneViolations > 0) return true;
  if (objective.type === 'EXACT_LINES' && p.linesCleared > objective.target) return true;
  return false;
}

/**
 * Star awarding, per Phase 3 P6. Tiers are evaluated tightest-first.
 * piecesUsed (lowerIsBetter): 3★ if used <= tiers[2], 2★ if <= tiers[1], 1★ if <= tiers[0].
 * linesCleared (higherIsBetter): 3★ if lines >= tiers[2], etc.
 * Returns 0 for a run that did not complete (caller guards).
 */
export function awardStars(stars, piecesUsed, linesCleared, completed) {
  if (!completed) return 0;
  const tiers = [...stars.tiers].sort((a, b) => b.stars - a.stars); // [3★, 2★, 1★]
  for (const tier of tiers) {
    const ok = stars.direction === 'lowerIsBetter'
      ? piecesUsed <= tier.threshold
      : linesCleared >= tier.threshold;
    if (ok) return tier.stars;
  }
  return 0;
}

export function starMetricLabel(stars) {
  return stars.metric === 'piecesUsed' ? 'pieces' : 'lines';
}

/* ------------------------------------------------------------------ */
/* Campaign unlock policy (P7)                                         */
/* ------------------------------------------------------------------ */

/** Sum of stars earned in a chapter. */
export function chapterStars(save, chapterId) {
  const ch = getChapter(chapterId);
  let sum = 0;
  for (const id of ch.levelIds) {
    const p = save?.campaign?.levelProgress?.[id];
    if (p) sum += p.stars || 0;
  }
  return sum;
}

/** True if the level's chapter is unlocked (P7: previous chapter has >= minStars incl. boss >= 1★). */
export function chapterUnlocked(save, chapterId) {
  const ch = getChapter(chapterId);
  if (!ch.unlock.requiresChapter) return true;
  const prev = getChapter(ch.unlock.requiresChapter);
  if (chapterStars(save, prev.id) < ch.unlock.minStars) return false;
  // boss requirement: >= 1 star on the chapter's final (boss) level
  if (ch.unlock.requiresBoss) {
    const boss = save?.campaign?.levelProgress?.[ch.unlock.requiresBoss];
    if (!boss || (boss.stars || 0) < 1) return false;
  }
  return true;
}

/** A level is unlocked if its chapter is unlocked and the previous level in the chapter has >= 1 star. */
export function isLevelUnlocked(save, levelId) {
  const level = getLevel(levelId);
  if (!chapterUnlocked(save, level.chapterId)) return false;
  if (level.slotInChapter === 1) return true;
  const prev = LEVELS.find((l) => l.chapterId === level.chapterId && l.slotInChapter === level.slotInChapter - 1);
  const p = prev && save?.campaign?.levelProgress?.[prev.id];
  return !!(p && (p.stars || 0) >= 1);
}

/** Total campaign stars earned. */
export function totalCampaignStars(save) {
  let sum = 0;
  for (const ch of CHAPTERS) sum += chapterStars(save, ch.id);
  return sum;
}

/** The highest unlocked level id in the campaign (for map scrolling). */
export function highestUnlockedLevel(save) {
  let last = LEVELS[0].id;
  for (const l of LEVELS) {
    if (isLevelUnlocked(save, l.id)) last = l.id;
  }
  return last;
}

export { CAMPAIGN, LEVELS, CHAPTERS, LEVEL_BY_ID, nextLevelId, getLevel, getChapter };
