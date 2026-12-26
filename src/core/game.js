// BLOCKVERSE — shared puzzle game controller.
// Both Classic and Adventure modes drive this class; mode-specific rules
// (win/fail conditions, scoring display) are injected via callbacks.

import {
  createBoard, applyMove, anyMovePossible, canPlace, BOARD_SIZE,
} from './logic.js';
import { dealTray } from './pieces.js';
import { audio } from './audio.js';

export class PuzzleGame {
  /**
   * @param {import('./scene.js').Scene3D} scene
   * @param {object} hooks
   *   onMove(state, result)   after every placement
   *   onGameOver(state)       no remaining piece fits
   *   evaluate(state)         return 'win' | 'fail' | null (mode rules)
   */
  constructor(scene, hooks = {}) {
    this.scene = scene;
    this.hooks = hooks;
    this.canvas = scene.canvas;
    this._drag = null;
    this._busy = false;
    this._bind();
  }

  _bind() {
    // Store bound handlers so they can be removed by destroy().
    this._hDown = (e) => this._onDown(e);
    this._hMove = (e) => this._onMove(e);
    this._hUp = (e) => this._onUp(e);
    this._hCancel = (e) => this._onUp(e);
    this.canvas.addEventListener('pointerdown', this._hDown);
    window.addEventListener('pointermove', this._hMove);
    window.addEventListener('pointerup', this._hUp);
    window.addEventListener('pointercancel', this._hCancel);
  }

  /** Start a new game. config: { blockers, frozen, shapePool, moveLimit } */
  newGame(config = {}) {
    this.config = {
      blockers: config.blockers || [],
      frozen: config.frozen || [],
      shapePool: config.shapePool || null,
      moveLimit: config.moveLimit || null,
    };
    this.board = createBoard();
    for (const [x, y] of this.config.blockers) this.board[y][x] = { c: 0 };
    for (const [x, y] of this.config.frozen) this.board[y][x] = { f: 2 };

    this.tray = dealTray(this.config.shapePool);
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.movesUsed = 0;
    this.rowsCleared = 0;
    this.colsCleared = 0;
    this.frozenBroken = 0;
    this.totalLines = 0;
    this.over = false;
    this._drag = null;
    this._busy = false;

    this.scene.syncBoard(this.board);
    this.scene.setTray(this.tray);
    this.scene.dealIn();
    this.scene.hideGhost();
  }

  get state() {
    return {
      score: this.score,
      combo: this.combo,
      maxCombo: this.maxCombo,
      movesUsed: this.movesUsed,
      moveLimit: this.config.moveLimit,
      movesLeft: this.config.moveLimit ? this.config.moveLimit - this.movesUsed : null,
      rowsCleared: this.rowsCleared,
      colsCleared: this.colsCleared,
      frozenBroken: this.frozenBroken,
      totalLines: this.totalLines,
      tray: this.tray,
      board: this.board,
    };
  }

  _onDown(e) {
    if (this.over || this._busy || this._drag) return;
    const idx = this.scene.pickTrayPiece(e);
    if (idx === null || !this.tray[idx]) return;
    e.preventDefault();
    const group = this.scene.traySlots[idx];
    this._drag = { idx, group, cell: null, valid: false };
    group.scale.setScalar(1.0); // full board size while dragging
    audio.pick();
    this.canvas.setPointerCapture?.(e.pointerId);
  }

  _onMove(e) {
    if (!this._drag) return;
    const { idx, group } = this._drag;
    this.scene.moveDragged(group, e);
    const piece = this.tray[idx];
    // Target = board cell under the dragged piece itself (which is offset
    // up-screen from the finger), so ghost and piece always agree.
    const target = this.scene.draggedTargetCell(group);
    this._drag.cell = target;
    if (target) {
      const valid = canPlace(this.board, piece.shape.cells, target.x, target.y);
      this._drag.valid = valid;
      this.scene.showGhost(piece.shape, target.x, target.y, valid);
    } else {
      this._drag.valid = false;
      this.scene.hideGhost();
    }
  }

  _onUp(e) {
    if (!this._drag) return;
    const { idx, group, cell, valid } = this._drag;
    this._drag = null;
    this.scene.hideGhost();

    if (!cell || !valid) {
      audio.invalid();
      this.scene.returnToTray(group);
      return;
    }
    this._place(idx, cell.x, cell.y);
  }

  _place(idx, x, y) {
    const piece = this.tray[idx];
    const preBoard = this.board.map((row) => row.slice()); // for clear FX colours
    const result = applyMove(this.board, piece.shape.cells, x, y, piece.colour, this.combo);
    if (!result) {
      this.scene.returnToTray(this.scene.traySlots[idx]);
      return;
    }

    this._busy = true;
    this.movesUsed++;
    this.score += result.points;
    this.combo = result.combo;
    this.maxCombo = Math.max(this.maxCombo, result.combo);
    this.rowsCleared += result.clear.rowsCleared;
    this.colsCleared += result.clear.colsCleared;
    this.frozenBroken += result.clear.frozenBroken;
    this.totalLines += result.clear.lines;

    // Remove the used piece from the tray scene.
    const group = this.scene.traySlots[idx];
    group.visible = false;
    this.tray[idx] = null;

    // Animate: pop the placed blocks, burst particles on clears.
    this.scene.animatePlace(result.placed, piece.colour);
    if (result.clear.lines > 0) {
      audio.clear(result.combo);
      if (result.clear.frozenBroken > 0) audio.frozen();
      this.scene.animateClear(result.clear.cells, preBoard);
      // Re-sync after the shrink animation finishes.
      setTimeout(() => this.scene.syncBoard(this.board), 200);
    } else {
      audio.place();
      // animatePlace already positioned the new meshes; no full re-sync
      // needed (it would kill the pop animation).
    }
    if (navigator.vibrate && this.hooks.haptics) {
      navigator.vibrate(result.clear.lines > 0 ? [20, 30, 20] : 12);
    }

    this.hooks.onMove?.(this.state, result);

    // Refill the tray when all three pieces are used.
    if (this.tray.every((p) => p === null)) {
      this.tray = dealTray(this.config.shapePool);
      this.scene.setTray(this.tray);
      this.scene.dealIn();
    }

    // Mode-specific win/fail evaluation.
    const verdict = this.hooks.evaluate?.(this.state);
    if (verdict === 'win' || verdict === 'fail') {
      this.over = true;
      this._busy = false;
      this.hooks.onEnd?.(verdict, this.state);
      return;
    }

    // Game-over: no remaining piece can be placed anywhere.
    const remaining = this.tray.filter(Boolean).map((p) => p.shape.cells);
    if (remaining.length && !anyMovePossible(this.board, remaining)) {
      this.over = true;
      this._busy = false;
      this.hooks.onGameOver?.(this.state);
      return;
    }

    this._busy = false;
  }

  /** Force-end the game (e.g. pause menu quit). */
  end() {
    this.over = true;
    this._drag = null;
    this.scene.hideGhost();
  }

  /** End and release DOM listeners (called when leaving the screen). */
  destroy() {
    this.end();
    this.canvas.removeEventListener('pointerdown', this._hDown);
    window.removeEventListener('pointermove', this._hMove);
    window.removeEventListener('pointerup', this._hUp);
    window.removeEventListener('pointercancel', this._hCancel);
  }
}
