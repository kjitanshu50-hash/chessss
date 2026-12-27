/**
 * Phase 4 — campaign bundle loader tests.
 *
 * Verifies the committed src/data/campaign.js bundle against the Phase 3
 * source of truth (phase3/ — git-ignored dev-time extraction; the test
 * skips gracefully when the extraction is absent).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PHASE3 = join(ROOT, 'phase3');
const hasPhase3 = existsSync(join(PHASE3, 'data', 'campaign.json'));

const { CAMPAIGN, LEVELS, CHAPTERS, PIECES, LEVEL_BY_ID } = await import('../src/data/campaign.js');
const { materializeLevel, gridStringsToBoard, hasCompleteLine } = await import('../src/core/campaign.js');

test('bundle structure: 200 levels, 10 chapters, 30 pieces, ids unique', () => {
  if (!hasPhase3) return;
  assert.equal(LEVELS.length, 200);
  assert.equal(CHAPTERS.length, 10);
  assert.equal(Object.keys(PIECES).length, 30);
  assert.equal(Object.keys(LEVEL_BY_ID).length, 200);
  const ids = new Set(LEVELS.map((l) => l.id));
  assert.equal(ids.size, 200);
});

test('every level materializes, initial grid clean and starter line-free', () => {
  if (!hasPhase3) return;
  for (const raw of LEVELS) {
    const level = materializeLevel(raw);
    assert.equal(level.grid.length, 8);
    assert.equal(level.grid[0].length, 8);
    assert.equal(hasCompleteLine(level.grid), false, `${raw.id}: initial grid contains a complete line`);
    assert.equal(level.maxPieces, raw.limits.maxPieces);
    assert.ok(level.sequence.length >= level.maxPieces, `${raw.id}: sequence shorter than budget`);
  }
});

test('star tiers are strictly nested (1 < 2 < 3 by threshold, for piecesUsed)', () => {
  if (!hasPhase3) return;
  for (const level of LEVELS) {
    const tiers = [...level.stars.tiers].sort((a, b) => a.stars - b.stars);
    assert.deepEqual(tiers.map((t) => t.stars), [1, 2, 3], `${level.id}: tier set`);
    if (level.stars.direction === 'lowerIsBetter') {
      assert.ok(tiers[0].threshold > tiers[1].threshold && tiers[1].threshold > tiers[2].threshold,
        `${level.id}: not strictly nested (lowerIsBetter)`);
    } else {
      assert.ok(tiers[0].threshold < tiers[1].threshold && tiers[1].threshold < tiers[2].threshold,
        `${level.id}: not strictly nested (higherIsBetter)`);
    }
  }
});

test('ZONE_CLEAR zones are filled cells; KEEP_ZONE_EMPTY zones are empty cells', () => {
  if (!hasPhase3) return;
  for (const raw of LEVELS) {
    if (raw.objective.type === 'ZONE_CLEAR') {
      assert.ok(Array.isArray(raw.objective.zones) && raw.objective.zones.length > 0);
      for (const zone of raw.objective.zones) {
        for (const [row, col] of zone) {
          assert.equal(gridStringsToBoard(raw.board.initialGrid)[row][col], 1,
            `${raw.id}: ZONE_CLEAR cell (${row},${col}) must be filled at start`);
        }
      }
    } else if (raw.objective.type === 'KEEP_ZONE_EMPTY') {
      for (const zone of raw.objective.zones) {
        for (const [row, col] of zone) {
          assert.equal(gridStringsToBoard(raw.board.initialGrid)[row][col], 0,
            `${raw.id}: KEEP_ZONE_EMPTY cell (${row},${col}) must be empty at start`);
        }
      }
    }
  }
});

test('maxPieces is consistent with star tiers', () => {
  if (!hasPhase3) return;
  for (const level of LEVELS) {
    if (level.stars.metric === 'piecesUsed') {
      // budget = 1-star threshold (the fail-safe consumption cap)
      assert.equal(level.limits.maxPieces, level.stars.tiers.find((t) => t.stars === 1).threshold,
        `${level.id}: maxPieces must equal 1★ threshold`);
    } else {
      // linesCleared levels: budget = objective target
      assert.equal(level.limits.maxPieces, level.objective.target,
        `${level.id}: maxPieces must equal the objective target`);
    }
  }
});

test('committed bundle matches regenerator output byte-for-byte', () => {
  if (!hasPhase3) return;
  const before = readFileSync(join(ROOT, 'src', 'data', 'campaign.js'), 'utf8');
  execFileSync(process.execPath, [join(ROOT, 'tools', 'generate-campaign-bundle.mjs')], { stdio: 'pipe' });
  const after = readFileSync(join(ROOT, 'src', 'data', 'campaign.js'), 'utf8');
  assert.equal(after, before, 'committed bundle is stale or hand-edited');
});
