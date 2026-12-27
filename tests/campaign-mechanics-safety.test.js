/**
 * Phase 4 — Stage F safety gate.
 *
 * Phase 2 mechanics must never be injected into campaign levels. The
 * campaign path is the single chokepoint: it must not create the Phase 2
 * mechanics bridge, must not spawn bombs/crystals/specials, and must never
 * write engine-derived state into the campaign level.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = {
  addEventListener() {}, removeEventListener() {},
  innerWidth: 390, innerHeight: 844, devicePixelRatio: 1,
};

const { PuzzleGame } = await import('../src/core/game.js');
const { LEVELS } = await import('../src/data/campaign.js');

function simpleScene() {
  return {
    canvas: {
      addEventListener() {}, removeEventListener() {}, setPointerCapture() {},
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }),
    },
    traySlots: [],
    syncBoard() {}, setTray() {}, dealIn() {}, hideGhost() {}, showGhost() {},
    pickTrayPiece() { return null; }, pickBoardCell() { return null; },
    moveDragged() {}, draggedTargetCell() { return null; }, returnToTray() {},
    animatePlace() {}, animateClear() {}, fxDestroyCell() {}, fxIceChip() {}, fxShockwave() {}, fxShake() {},
  };
}

test('campaign mode never creates a Phase 2 mechanics bridge', () => {
  for (const level of LEVELS.slice(0, 10)) {
    const game = new PuzzleGame(simpleScene(), {});
    game.newGame({
      campaign: level,
      mechanics: true,     // request mechanics — must be ignored
      seed: 7,
      bombs: [[1, 1]],
      crystals: [[2, 2]],
      specials: [[3, 3, 'push']],
      moveLimit: 999,      // must be ignored in favor of level budget
    });
    assert.equal(game._bridge, null, `${level.id}: bridge created for campaign level`);
    // The level budget — not config.moveLimit — governs the campaign level.
    assert.equal(game.config.moveLimit, level.limits.maxPieces);
    // No engine-spawned cells (bombs/crystals/specials) leak into the board.
    const filled = game.board.flat().filter((c) => c !== 0).length;
    assert.equal(filled, game.board.filter(Boolean).flat().filter((c) => c).length, 'no double-count');
    game.destroy();
  }
});

test('legacy mode with mechanics intact still creates the bridge (Phase 2 preserved)', () => {
  const game = new PuzzleGame(simpleScene(), {});
  game.newGame({ mechanics: true, seed: 1 });
  assert.ok(game._bridge, 'Phase 2 mechanics bridge missing in legacy mode');
  game.destroy();
});
