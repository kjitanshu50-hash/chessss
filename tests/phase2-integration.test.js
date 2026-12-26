/**
 * BLOCKVERSE — Phase 2 ↔ Phase 1 integration tests.
 * Exercises the adapters + engine over the real logic.js board.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBoard, findClears } from '../src/core/logic.js';
import { MechanicsBridge } from '../src/core/phase2/bridge.js';
import { BlockColor, PowerUpType, SpecialEffect } from '../.build/phase2/index.js';

function makeBoard() { return createBoard(); }
function place(board, x, y, colour = 0) {
  const cell = { c: colour };
  board[y][x] = cell;
  return cell;
}
function placeFrozen(board, x, y, layers = 2) { board[y][x] = { f: layers }; }
function makeBridge(board, seed) {
  return new MechanicsBridge(board, seed !== undefined ? { seed } : {});
}

test('adapter wraps a plain normal cell in place and keeps identity', () => {
  const board = makeBoard();
  place(board, 3, 3, 0);
  const b = makeBridge(board).board.getCell(3, 3);
  assert.notEqual(b, null);
  assert.equal(b.kind, 'normal');
  assert.equal(b.color, BlockColor.Red);
  assert.equal(board[3][3], b); // identity: underlying cell IS the IBlock
  assert.equal(makeBridge(board).board.getCell(3, 3), b); // stable instance
});

test('adapter wraps a plain frozen cell into an Ice block with live f sync', () => {
  const board = makeBoard();
  placeFrozen(board, 1, 1, 2);
  const b = makeBridge(board).board.getCell(1, 1);
  assert.equal(b.kind, 'ice');
  assert.equal(b.iceLayers, 2);
  assert.equal(board[1][1].f, 2);
  b.iceLayers = 1;
  assert.equal(board[1][1].f, 1); // underlying cell stays in sync
});

test('setCell / removeBlock round-trip through the board', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  const cell = bridge.spawnBomb(4, 4, 3, 1);
  assert.equal(board[4][4].kind, 'bomb');
  assert.equal(board[4][4].bombRadius, 1);
  assert.equal(bridge.board.getCell(4, 4), cell);
  bridge.board.removeBlock(cell);
  assert.equal(board[4][4], 0);
  assert.equal(cell.destroyed, true);
  assert.equal(bridge.board.getCell(4, 4), null);
});

test('Bomb: detonates in a radius and clears neighbors', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 42);
  const bomb = bridge.spawnBomb(4, 4, 0, 1);
  place(board, 3, 4, 1); place(board, 5, 4, 2);
  place(board, 4, 3, 3); place(board, 4, 5, 4);
  const res = bridge.resolveMatch([bomb]);
  assert.equal(res.bombsDetonated, 1);
  assert.equal(res.blocksCleared, 5);
  assert.equal(board[4][4], 0);
  assert.equal(board[4][3], 0);
  assert.equal(board[4][5], 0);
  assert.equal(board[3][4], 0);
  assert.equal(board[5][4], 0);
});

test('Bomb: chains into adjacent bombs', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 7);
  const b1 = bridge.spawnBomb(2, 2, 0, 1);
  bridge.spawnBomb(3, 2, 1, 1);
  const res = bridge.resolveMatch([b1]);
  assert.equal(res.bombsDetonated, 2);
  assert.equal(board[2][2], 0);
  assert.equal(board[2][3], 0);
});

test('Ice: chips one layer per match and melts under bombs', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 99);
  placeFrozen(board, 1, 1, 2);
  const ice = bridge.board.getCell(1, 1);
  const res = bridge.resolveMatch([ice]);
  assert.equal(res.blocksCleared, 0); // survived: chipped 2 -> 1
  assert.equal(board[1][1].f, 1);
  assert.equal(bridge.stats.iceCracked, 1);

  // Documented vendored behavior: a match that chips ice to 0 survives the
  // pass; the ice is destroyed on the match AFTER that. (QA session owns this.)
  const res2 = bridge.resolveMatch([bridge.board.getCell(1, 1)]);
  assert.equal(board[1][1].f, 0);
  const res3 = bridge.resolveMatch([bridge.board.getCell(1, 1)]);
  assert.equal(board[1][1], 0);
  assert.equal(bridge.stats.iceDestroyed, 1);
  assert.equal(ice.destroyed, true);
});

test('Ice: bomb melts ice instantly', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 5);
  placeFrozen(board, 1, 1, 3);
  const bomb = bridge.spawnBomb(2, 1, 0, 1);
  bridge.resolveMatch([bomb]);
  assert.equal(board[1][1], 0);
  assert.equal(bridge.stats.iceDestroyed, 1);
});

test('Crystal: indestructible to a plain match', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  const cry = bridge.spawnCrystal(0, 0);
  const res = bridge.resolveMatch([cry]);
  assert.equal(res.blocksCleared, 0);
  assert.equal(board[0][0].kind, 'crystal');
  assert.equal(cry.destroyed, false);
});

test('Crystal: shatters in a bomb blast', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 11);
  const cry = bridge.spawnCrystal(1, 1);
  const bomb = bridge.spawnBomb(2, 1, 0, 1);
  const res = bridge.resolveMatch([bomb]);
  assert.equal(cry.destroyed, true);
  assert.equal(res.crystalsShattered, 1);
  assert.equal(board[1][1], 0);
});

test('Combo: tracks combo across clears, then resets after grace', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 1);
  const events = [];
  bridge.onEvent((e) => events.push(e));
  place(board, 0, 0, 0); place(board, 1, 0, 1);
  bridge.resolveMatch([bridge.board.getCell(0, 0), bridge.board.getCell(1, 0)]);
  assert.equal(bridge.engine.comboValue, 1);
  assert.equal(events.some((e) => e.type === 'comboTriggered'), false);

  place(board, 2, 0, 2); place(board, 3, 0, 3);
  bridge.resolveMatch([bridge.board.getCell(2, 0), bridge.board.getCell(3, 0)]);
  assert.equal(bridge.engine.comboValue, 2);
  assert.equal(events.some((e) => e.type === 'comboTriggered' && e.comboCount === 2), true);

  bridge.noteQuietMove();
  assert.equal(bridge.engine.comboValue, 2); // grace absorbs one quiet move
  bridge.noteQuietMove();
  assert.equal(bridge.engine.comboValue, 0);
});

test('Special: line-clear special wipes its row', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  const special = bridge.spawnSpecial(3, 4, 'lineH', 0);
  for (let x = 0; x < 8; x++) if (x !== 3) place(board, x, 4, 1);
  const res = bridge.resolveMatch([special]);
  assert.equal(res.blocksCleared, 8);
  assert.equal(bridge.stats.blocksCleared, 8);
});

test('Power-up: Hammer destroys a single crystal', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  const cry = bridge.spawnCrystal(0, 0);
  const res = bridge.activatePowerUp(PowerUpType.Hammer, { x: 0, y: 0 });
  assert.equal(res.applied, true);
  assert.equal(cry.destroyed, true);
});

test('Power-up: ColorBomb clears every block of one color', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  place(board, 0, 0, 2); // emerald
  place(board, 1, 1, 2);
  place(board, 2, 2, 3);
  const res = bridge.activatePowerUp(PowerUpType.ColorBomb, null, BlockColor.Green);
  assert.equal(res.clearedBlockIds.length, 2);
});

test('Power-up: Thaw melts a frozen cell', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  placeFrozen(board, 2, 2, 2);
  const ice = bridge.board.getCell(2, 2);
  const res = bridge.activatePowerUp(PowerUpType.Thaw, { x: 2, y: 2 });
  assert.equal(res.applied, true);
  assert.equal(board[2][2], 0);
  assert.equal(ice.destroyed, true);
});

test('Power-up: ComboBoost pre-advances the next clear', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  place(board, 0, 0, 0);
  bridge.activatePowerUp(PowerUpType.ComboBoost);
  bridge.resolveMatch([bridge.board.getCell(0, 0)]);
  assert.equal(bridge.engine.comboValue, 2);
});

test('Power-up: Shuffle keeps the same block set', () => {
  const board = makeBoard();
  const bridge = makeBridge(board, 1234);
  place(board, 0, 0, 1); place(board, 1, 0, 2); place(board, 2, 0, 3);
  const idsBefore = bridge.board.allBlocks().map((b) => b.id).sort();
  bridge.activatePowerUp(PowerUpType.Shuffle);
  const idsAfter = bridge.board.allBlocks().map((b) => b.id).sort();
  assert.deepEqual(idsAfter, idsBefore);
});

test('Parity: a plain row clear removes all cells', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  for (let x = 0; x < 7; x++) place(board, x, 0, 0);
  place(board, 7, 0, 1);
  const { rows } = findClears(board);
  assert.equal(rows.length, 1);
  const seeds = [];
  for (let x = 0; x < 8; x++) {
    const b = bridge.board.getCell(x, 0);
    if (b) seeds.push(b);
  }
  const res = bridge.resolveMatch(seeds);
  assert.equal(res.blocksCleared, 8);
  for (let x = 0; x < 8; x++) assert.equal(board[0][x], 0);
});

test('Parity: ice in a cleared line survives as a cracked cell', () => {
  const board = makeBoard();
  const bridge = makeBridge(board);
  for (let x = 0; x < 7; x++) place(board, x, 0, 0);
  placeFrozen(board, 7, 0, 2);
  const { rows } = findClears(board);
  assert.equal(rows.length, 1);
  const seeds = [];
  for (let x = 0; x < 8; x++) {
    const b = bridge.board.getCell(x, 0);
    if (b) seeds.push(b);
  }
  bridge.resolveMatch(seeds);
  assert.equal(board[0][0], 0); // normal cells removed
  assert.equal(board[0][7].f, 1); // ice chipped once
  assert.equal(bridge.stats.iceCracked, 1);
});
