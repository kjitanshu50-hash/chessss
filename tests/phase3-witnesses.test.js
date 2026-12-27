/**
 * BLOCKVERSE Phase 4 — runtime witness replay (Stage D, the gate).
 *
 * Every one of the 200 shipped solution witnesses is replayed through the
 * production gameplay code path (PuzzleGame._place → logic.js + campaign
 * objective tracker). This is the same code a player touches; nothing in
 * these tests re-implements the rules.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

globalThis.window = {
  addEventListener() {}, removeEventListener() {},
  innerWidth: 390, innerHeight: 844, devicePixelRatio: 1,
};

const PHASE3 = join(__dirname, '..', 'phase3');

const { PuzzleGame } = await import('../src/core/game.js');
const { LEVELS } = await import('../src/data/campaign.js');

// Stub scene — mirrors what controller-integration.test.js does.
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

function loadSolution(levelId) {
  return JSON.parse(readFileSync(join(PHASE3, 'data', 'solutions', `${levelId}.solution.json`), 'utf8'));
}

function replay(level) {
  const solution = loadSolution(level.id);
  const outcomes = [];
  let lastMoveLines = null;
  const game = new PuzzleGame(simpleScene(), {
    onMove: (state, result) => { lastMoveLines = result.clear.lines; },
    onEnd: (verdict, state) => { outcomes.push({ verdict, reason: state.campaign?.outcome?.reason }); },
  });
  game.newGame({ campaign: level });
  const prefilledCount = game.board.flat().filter((c) => c !== 0).length;
  const initialSequence = game.state.tray.filter(Boolean).map((p) => p.pieceId).join('|');

  // ---- witness piece sequence must match the tray exactly ----
  for (const [i, move] of solution.moves.entries()) {
    const slot0 = game.state.tray[0];
    assert.ok(slot0, `${level.id}: tray empty at move ${i + 1}`);
    assert.equal(slot0.pieceId, move.piece,
      `${level.id}: tray slot 0 has ${slot0.pieceId} but witness move ${i + 1} uses ${move.piece}`);
    assert.equal(i, game.state.campaign.piecesUsed, `${level.id}: pieces used drifted at move ${i + 1}`);

    const preBoard = JSON.stringify(game.board.map((r) => r.map((c) => (c === 0 ? 0 : c.c))));
    game._place(0, move.col, move.row);
    // witness lines claims must match reality (strict per-move check)
    assert.equal(lastMoveLines, move.linesCleared,
      `${level.id}: move ${i + 1} claims ${move.linesCleared} lines, actual ${lastMoveLines}`);
    // completed exactly on the last move — never before
    if (i < solution.moves.length - 1) {
      assert.equal(game.state.campaign.outcome?.verdict ?? null, null,
        `${level.id}: completed after move ${i + 1}, before the published ${solution.moves.length}-piece solution`);
      assert.notEqual(game.over, true, `${level.id}: game ended prematurely after move ${i + 1}`);
    }
  }

  const final = game.state.campaign;
  const completed = final?.outcome?.verdict === 'win';
  const stars = final?.stars ?? 0;
  return {
    level, solution, game, final, completed, stars,
    outcomes, prefilledCount, initialSequence,
    movesLeft: final ? final.piecesLeft : null,
  };
}

test('all 200 witnesses replay to victory with 3 stars through production logic', () => {
  const failures = [];
  const starCount = {};
  for (const level of LEVELS) {
    try {
      const r = replay(level);
      if (!r.completed) failures.push(`${level.id}: not completed (reason=${r.outcomes[0]?.reason})`);
      else {
        starCount[r.stars] = (starCount[r.stars] || 0) + 1;
        if (r.stars !== 3) failures.push(`${level.id}: won with ${r.stars} stars, expected 3 (witness is the best run)`);
      }
      // budget: witness must never spend more than the level budget
      if (r.game.state.campaign.piecesUsed > level.limits.maxPieces) {
        failures.push(`${level.id}: witness exceeded budget (${r.game.state.campaign.piecesUsed} > ${level.limits.maxPieces})`);
      }
      r.game.destroy();
    } catch (err) {
      failures.push(`${level.id}: ${err.message}`);
    }
  }
  assert.deepEqual(failures, [], 'witness replay failures:\n' + failures.join('\n  '));
});

test('campaign levels restart deterministically (same initial board and sequence)', () => {
  for (const level of LEVELS) {
    const a = replay(level);
    const b = replay(level);
    assert.equal(a.initialSequence, b.initialSequence, `${level.id}: tray sequence not deterministic`);
    assert.equal(a.prefilledCount, b.prefilledCount, `${level.id}: prefilled count differs across replays`);
    assert.equal(a.completed, b.completed, `${level.id}: replay verdict differs`);
    assert.equal(a.stars, b.stars, `${level.id}: star awards differ across replays`);
    a.game.destroy();
    b.game.destroy();
  }
});

test('restart a level restores the initial board and sequence after a win', () => {
  const level = LEVELS[0]; // ch01-l01
  const game = new PuzzleGame(simpleScene(), {});
  game.newGame({ campaign: level });
  const boardBefore = JSON.stringify(game.board.map((r) => r.map((c) => (c === 0 ? 0 : 1))));
  const seqBefore = JSON.stringify(game.state.tray.filter(Boolean).map((p) => p.pieceId));
  for (const move of loadSolution(level.id).moves) {
    game._place(0, move.col, move.row);
    if (game.over) break;
  }
  assert.equal(game._campaign.outcome?.verdict, 'win');
  game.newGame({ campaign: level }); // restart
  const boardAfter = JSON.stringify(game.board.map((r) => r.map((c) => (c === 0 ? 0 : 1))));
  const seqAfter = JSON.stringify(game.state.tray.filter(Boolean).map((p) => p.pieceId));
  assert.equal(boardAfter, boardBefore, 'restart did not restore the prefilled board');
  assert.equal(seqAfter, seqBefore, 'restart did not restore the tray sequence');
  assert.equal(game._campaign.cursor, 0);
  assert.equal(game.state.campaign.piecesUsed, 0);
  game.destroy();
});

test('campaign mode: only the first (current) piece is playable', () => {
  const level = LEVELS[0];
  const game = new PuzzleGame(simpleScene(), {});
  game.newGame({ campaign: level });
  // Try to place piece from slot 1 — must be rejected by the controller.
  const tray = game.state.tray;
  assert.ok(tray[1], 'turn 3 unavailable');
  // _place with idx=1 must no-op (strict sequence).
  game._place(1, 0, 0);
  assert.equal(game.state.campaign.piecesUsed, 0, 'a non-current piece was placed');
  game.destroy();
});

test('campaign mode: windowing tray shows lookahead, only slot 0 interactive', () => {
  const level = LEVELS[0];
  const game = new PuzzleGame(simpleScene(), {});
  game.newGame({ campaign: level });
  const seq = level.tray.pieceSequence;
  assert.equal(game.state.tray[0].pieceId, seq[0]);
  assert.equal(game.state.tray[1].pieceId, seq[1]);
  assert.equal(game.state.tray[2].pieceId, seq[2]);
  // After one placement, slots shift by one.
  const move = loadSolution(level.id).moves[0];
  game._place(0, move.col, move.row);
  assert.equal(game.state.tray[0].pieceId, seq[1]);
  assert.equal(game.state.tray[1].pieceId, seq[2]);
  assert.equal(game.state.tray[2].pieceId, seq[3]);
  game.destroy();
});

test('extras: campaign witnesses never exceed the piece budget', () => {
  for (const level of LEVELS) {
    const r = replay(level);
    assert.ok(r.game.state.campaign.piecesUsed <= level.limits.maxPieces,
      `${level.id} pays ${r.game.state.campaign.piecesUsed} > budget ${level.limits.maxPieces}`);
    r.game.destroy();
  }
});
