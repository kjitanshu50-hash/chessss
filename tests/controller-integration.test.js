/**
 * BLOCKVERSE — full controller integration (mechanics ON and OFF).
 * Drives PuzzleGame._place with a stub scene + window to verify the wiring:
 * mechanics bridge, events, stats, tray, scoring and clear FX hooks.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM-ish stubs so PuzzleGame can be constructed in Node.
globalThis.window = {
  addEventListener() {}, removeEventListener() {},
  innerWidth: 390, innerHeight: 844,
};
// Node has a getter-only navigator; game.js only reads it later, so just omit.

function makeScene() {
  const calls = { animatePlace: 0, syncBoard: 0, fxDestroy: 0, fxIceChip: 0, fxShake: 0, fxShockwave: 0, animateClear: 0 };
  const scene = {
    canvas: {
      addEventListener() {}, removeEventListener() {},
      setPointerCapture() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }),
    },
    traySlots: [
      { visible: true, scale: { setScalar() {}, x: 1 }, userData: {} },
      { visible: true, scale: { setScalar() {}, x: 1 }, userData: {} },
      { visible: true, scale: { setScalar() {}, x: 1 }, userData: {} },
    ],
    syncBoard() { calls.syncBoard++; },
    setTray() {},
    dealIn() {},
    hideGhost() {}, showGhost() {},
    pickTrayPiece() { return null; },
    pickBoardCell() { return null; },
    moveDragged() {}, draggedTargetCell() { return null; },
    returnToTray() {},
    animatePlace() { calls.animatePlace++; },
    animateClear() { calls.animateClear++; },
    fxDestroyCell() { calls.fxDestroy++; },
    fxIceChip() { calls.fxIceChip++; },
    fxShockwave() { calls.fxShockwave++; },
    fxShake() { calls.fxShake++; },
  };
  return { scene, calls };
}

function makeGame(config, hooks = {}) {
  // Lazy import so the stubs are in place first.
  return import('../src/core/game.js').then(({ PuzzleGame }) => {
    const { scene, calls } = makeScene();
    const game = new PuzzleGame(scene, { haptics: false, onMove() {}, ...hooks });
    game.newGame(config);
    return { game, scene, calls };
  });
}

test('controller with mechanics ON: plain placement scores and fires no clear', async () => {
  const { game } = await makeGame({ mechanics: true });
  const placed = { shape: { cells: [[0, 0]] }, colour: 0 };
  game.tray = [placed, null, null];
  const scoreBefore = game.score;
  game._place(0, 1, 1);
  assert.equal(game.score, scoreBefore + 1); // +1 per placed cell
  assert.equal(game.rowsCleared, 0);
  assert.ok(game.mechanics, 'engine should be constructed');
});

test('controller with mechanics ON: full row clear resolves through the engine', async () => {
  const { game, calls } = await makeGame({ mechanics: true });
  // Fill row 0 except cell (7,0).
  for (let x = 0; x < 7; x++) game.board[0][x] = { c: 0 };
  const placed = { shape: { cells: [[0, 0]] }, colour: 1 };
  game.tray = [placed, null, null];
  game._place(0, 7, 0);
  assert.equal(game.rowsCleared, 1);
  assert.equal(game.totalLines, 1);
  assert.ok(game.score > 8, `expected engine clear score, got ${game.score}`);
  assert.ok(calls.fxDestroy >= 1, 'blockDestroyed events drove FX');
});

test('controller: mechanics are OFF by default (Phase 1 path)', async () => {
  const { game } = await makeGame({});
  assert.equal(game.mechanics, null);
  assert.equal(game.mechanicsBoard, null);
});

test('controller with mechanics OFF: uses the original Phase 1 scoring', async () => {
  const { game, calls } = await makeGame({ mechanics: false });
  assert.equal(game.mechanics, null);
  for (let x = 0; x < 7; x++) game.board[0][x] = { c: 0 };
  const placed = { shape: { cells: [[0, 0]] }, colour: 1 };
  game.tray = [placed, null, null];
  game._place(0, 7, 0);
  // logic.js: 1 placed cell + 100 line + 0 bonus + 0 frozen = 101
  assert.equal(game.score, 101);
  assert.equal(game.rowsCleared, 1);
  assert.ok(calls.animateClear >= 1, 'original particles path used (no engine events)');
});

test('controller: frozen ice in a cleared line survives as cracked', async () => {
  const { game } = await makeGame({ mechanics: true });
  // Row 0: normal cells at x=0..5, ice at x=6 (2 layers), free at x=7.
  for (let x = 0; x < 6; x++) game.board[0][x] = { c: 0 };
  game.board[0][6] = { f: 2 };
  const placed = { shape: { cells: [[0, 0]] }, colour: 0 };
  game.tray = [placed, null, null];
  game._place(0, 7, 0); // complete the row -> line clear -> ice chipped once
  assert.equal(game.totalLines, 1);
  assert.equal(game.frozenBroken, 0);
  for (let x = 0; x < 6; x++) assert.equal(game.board[0][x], 0);
  assert.equal(game.board[0][7], 0); // placed cell counts as line too
  const ice = game.board[0][6];
  assert.ok(ice && ice.f === 1, `expected ice at 1 layer, got ${JSON.stringify(ice)}`);
  assert.equal(typeof ice.f, 'number');
});

test('controller: power-up hook is available and routes to the engine', async () => {
  const { game } = await makeGame({ mechanics: true });
  assert.equal(typeof game.activatePowerUp, 'function');
  game.board[0][0] = { c: 0 };
  game.tray = [{ shape: { cells: [[0, 0]] }, colour: 0 }, null, null];
  const res = game.activatePowerUp('hammer', { x: 0, y: 0 });
  assert.ok(res && res.applied, 'hammer power-up should be applied');
});

test('controller: destroy() releases the bridge', async () => {
  const { game } = await makeGame({ mechanics: true });
  const bridge = game.mechanics;
  assert.ok(bridge);
  game.destroy();
  assert.equal(game.mechanics, null);
});
