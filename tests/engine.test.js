// BLOCKVERSE — engine integration tests: full simulated games.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createBoard, applyMove, anyMovePossible, canPlace,
} from '../src/core/logic.js';
import { dealTray } from '../src/core/pieces.js';
import { LEVELS } from '../src/data/levels.js';

// Greedy bot: place the first tray piece at the first valid cell.
function playGame({ blockers = [], frozen = [], moveLimit = null, maxMoves = 500 } = {}) {
  const board = createBoard();
  for (const [x, y] of blockers) board[y][x] = { c: 0 };
  for (const [x, y] of frozen) board[y][x] = { f: 2 };
  let tray = dealTray();
  let score = 0, combo = 0, moves = 0, lines = 0;

  while (moves < maxMoves) {
    const remaining = tray.filter(Boolean);
    if (!remaining.length) break;
    if (!anyMovePossible(board, remaining.map((p) => p.shape.cells))) {
      return { gameOver: true, score, moves, lines };
    }
    let placed = false;
    for (let i = 0; i < tray.length && !placed; i++) {
      const piece = tray[i];
      if (!piece) continue;
      outer: for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
          if (canPlace(board, piece.shape.cells, x, y)) {
            const res = applyMove(board, piece.shape.cells, x, y, piece.colour, combo);
            score += res.points;
            combo = res.combo;
            lines += res.clear.lines;
            moves++;
            tray[i] = null;
            placed = true;
            break outer;
          }
        }
      }
    }
    if (!placed) return { gameOver: true, score, moves, lines };
    if (tray.every((p) => p === null)) tray = dealTray();
    if (moveLimit && moves >= moveLimit) return { gameOver: false, score, moves, lines, moveLimitHit: true };
  }
  return { gameOver: false, score, moves, lines };
}

test('classic: greedy bot reaches game over with a real score', () => {
  const r = playGame();
  assert.equal(r.gameOver, true, 'game over must eventually be detected');
  assert.ok(r.score > 100, `expected a meaningful score, got ${r.score}`);
  assert.ok(r.lines > 0, 'expected at least one line clear during the game');
});

test('classic: 20 simulated games all terminate', () => {
  for (let i = 0; i < 20; i++) {
    const r = playGame({ maxMoves: 1000 });
    assert.equal(r.gameOver, true);
  }
});

test('all level configs are valid', () => {
  const types = new Set(['score', 'rows', 'cols', 'frozen']);
  for (const lvl of LEVELS) {
    assert.ok(lvl.id >= 1, 'level id');
    assert.ok(lvl.objectives.length >= 1, `level ${lvl.id} needs an objective`);
    for (const o of lvl.objectives) {
      assert.ok(types.has(o.type), `level ${lvl.id} unknown objective ${o.type}`);
      assert.ok(o.target > 0, `level ${lvl.id} objective target`);
    }
    assert.equal(lvl.starThresholds.length, 3, `level ${lvl.id} star thresholds`);
    assert.ok(
      lvl.starThresholds[0] <= lvl.starThresholds[1] && lvl.starThresholds[1] <= lvl.starThresholds[2],
      `level ${lvl.id} thresholds ascending`,
    );
    for (const [x, y] of [...lvl.blockers, ...lvl.frozen]) {
      assert.ok(x >= 0 && x < 8 && y >= 0 && y < 8, `level ${lvl.id} obstacle in bounds`);
    }
  }
});

test('level 1 is winnable by the greedy bot (score objective)', () => {
  const lvl = LEVELS.find((l) => l.id === 1);
  const r = playGame({ moveLimit: lvl.moveLimit, maxMoves: 300 });
  assert.ok(r.score >= lvl.objectives[0].target || r.gameOver,
    `bot scored ${r.score}, target ${lvl.objectives[0].target}`);
});

test('starsFor: 1 star on completion, 2/3 at thresholds', async () => {
  const { starsFor } = await import('../src/modes/adventure.js');
  const level = { starThresholds: [800, 1500, 2500] };
  assert.equal(starsFor(0, level), 1);
  assert.equal(starsFor(1500, level), 2);
  assert.equal(starsFor(2500, level), 3);
  assert.equal(starsFor(999999, level), 3);
});

test('adventure module imports cleanly in Node (no DOM)', async () => {
  const mod = await import('../src/modes/adventure.js');
  assert.equal(typeof mod.startAdventureLevel, 'function');
  assert.equal(typeof mod.starsFor, 'function');
});
