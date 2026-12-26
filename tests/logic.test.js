// BLOCKVERSE — core logic tests (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createBoard, canPlace, placePiece, findClears, clearLines,
  anyMovePossible, scorePlacement, applyMove, BOARD_SIZE,
} from '../src/core/logic.js';
import { SHAPES, randomShape, dealTray } from '../src/core/pieces.js';

test('board starts empty 8x8', () => {
  const b = createBoard();
  assert.equal(b.length, BOARD_SIZE);
  assert.equal(b[0].length, BOARD_SIZE);
  assert.ok(b.flat().every((c) => c === 0));
});

test('canPlace rejects overlaps and out-of-bounds', () => {
  const b = createBoard();
  const sq = SHAPES.find((s) => s.id === 'square2').cells;
  assert.equal(canPlace(b, sq, 0, 0), true);
  assert.equal(canPlace(b, sq, 7, 7), false); // would overflow
  assert.equal(canPlace(b, sq, -1, 0), false);
  placePiece(b, sq, 0, 0, 1);
  assert.equal(canPlace(b, sq, 0, 0), false); // occupied
  assert.equal(canPlace(b, sq, 2, 0), true);
});

test('placePiece returns null on invalid placement and does not mutate', () => {
  const b = createBoard();
  const single = SHAPES.find((s) => s.id === 'single').cells;
  placePiece(b, single, 3, 3, 2);
  const before = JSON.stringify(b);
  assert.equal(placePiece(b, single, 3, 3, 1), null);
  assert.equal(JSON.stringify(b), before);
});

test('row clear: filling a row clears it', () => {
  const b = createBoard();
  for (let x = 0; x < 7; x++) b[0][x] = { c: 1 };
  const single = SHAPES.find((s) => s.id === 'single').cells;
  const res = applyMove(b, single, 7, 0, 2, 0);
  assert.equal(res.clear.rowsCleared, 1);
  assert.ok(b[0].every((c) => c === 0));
});

test('column clear: filling a column clears it', () => {
  const b = createBoard();
  for (let y = 0; y < 7; y++) b[y][0] = { c: 1 };
  const single = SHAPES.find((s) => s.id === 'single').cells;
  const res = applyMove(b, single, 0, 7, 2, 0);
  assert.equal(res.clear.colsCleared, 1);
  assert.ok(b.every((row) => row[0] === 0));
});

test('simultaneous row+column clear (cross)', () => {
  const b = createBoard();
  // Fill row 3 except x=3, and column 3 except y=3.
  for (let x = 0; x < 8; x++) if (x !== 3) b[3][x] = { c: 1 };
  for (let y = 0; y < 8; y++) if (y !== 3) b[y][3] = { c: 1 };
  const single = SHAPES.find((s) => s.id === 'single').cells;
  const res = applyMove(b, single, 3, 3, 2, 0);
  assert.equal(res.clear.lines, 2);
  assert.equal(res.clear.rowsCleared, 1);
  assert.equal(res.clear.colsCleared, 1);
});

test('frozen blocks need two clears', () => {
  const b = createBoard();
  for (let x = 0; x < 8; x++) b[0][x] = { c: 1 };
  b[0][4] = { f: 2 };
  const { rows } = findClears(b);
  assert.deepEqual(rows, [0]);
  const res = clearLines(b, rows, []);
  assert.equal(res.frozenCracked, 1);
  assert.equal(res.frozenBroken, 0);
  assert.deepEqual(b[0][4], { f: 1 }); // cracked, still there
  assert.equal(b[0][0], 0); // normal block removed
  // Second clear destroys it.
  for (let x = 0; x < 8; x++) if (x !== 4) b[0][x] = { c: 1 };
  const res2 = clearLines(b, findClears(b).rows, []);
  assert.equal(res2.frozenBroken, 1);
  assert.equal(b[0][4], 0);
});

test('anyMovePossible detects dead boards', () => {
  const b = createBoard();
  const sq = SHAPES.find((s) => s.id === 'square2').cells;
  assert.equal(anyMovePossible(b, [sq]), true);
  // Fill everything except isolated single cells; 2x2 cannot fit.
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) b[y][x] = { c: 1 };
  b[0][0] = 0; b[0][2] = 0; b[2][0] = 0; b[2][2] = 0;
  assert.equal(anyMovePossible(b, [sq]), false);
  const single = SHAPES.find((s) => s.id === 'single').cells;
  assert.equal(anyMovePossible(b, [single]), true);
});

test('scoring: placement + lines + combo + multi-line bonus', () => {
  assert.equal(scorePlacement({ cellsPlaced: 4, lines: 0, combo: 0 }), 4);
  assert.equal(scorePlacement({ cellsPlaced: 1, lines: 1, combo: 0 }), 101);
  assert.equal(scorePlacement({ cellsPlaced: 1, lines: 1, combo: 1 }), 201); // combo x2
  assert.equal(scorePlacement({ cellsPlaced: 1, lines: 2, combo: 0 }), 301); // 200 + 100 bonus
  assert.equal(scorePlacement({ cellsPlaced: 1, lines: 1, combo: 0, frozenBroken: 2 }), 151);
});

test('combo resets when a placement does not clear', () => {
  const b = createBoard();
  const single = SHAPES.find((s) => s.id === 'single').cells;
  for (let x = 0; x < 7; x++) b[0][x] = { c: 1 };
  const r1 = applyMove(b, single, 7, 0, 1, 0);
  assert.equal(r1.combo, 1);
  const r2 = applyMove(b, single, 0, 1, 1, r1.combo);
  assert.equal(r2.combo, 0);
});

test('dealTray always returns 3 pieces with colours', () => {
  for (let i = 0; i < 50; i++) {
    const tray = dealTray();
    assert.equal(tray.length, 3);
    for (const p of tray) {
      assert.ok(p.shape.cells.length >= 1);
      assert.ok(p.colour >= 0 && p.colour < 8);
    }
  }
});

test('randomShape only returns catalogued shapes', () => {
  const ids = new Set(SHAPES.map((s) => s.id));
  for (let i = 0; i < 200; i++) assert.ok(ids.has(randomShape().id));
});
