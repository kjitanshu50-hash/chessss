// BLOCKVERSE — shared puzzle game controller.
// Both Classic and Adventure modes drive this class; mode-specific rules
// (win/fail conditions, scoring display) are injected via callbacks.
//
// Phase 2 integration: the controller owns a MechanicsBridge (one per game).
// With mechanics enabled, line clears are resolved by the Phase 2 engine
// (bombs / ice / crystals / specials / combos); with mechanics disabled the
// original Phase 1 logic.js path is used unchanged.

import {
  createBoard, applyMove, anyMovePossible, canPlace, placePiece,
  findClears, BOARD_SIZE,
} from './logic.js';
import { dealTray } from './pieces.js';
import { audio } from './audio.js';
import { MechanicsBridge } from './phase2/bridge.js';

// Phase 2 colour → hex for particle FX (must stay in sync with adapters.ts).
const PHASE2_HEX = {
  red: 0xe94560, yellow: 0xf5a623, green: 0x2ecc71,
  blue: 0x3498db, purple: 0x9b59b6, orange: 0xe67e22,
};

export class PuzzleGame {
  /**
   * @param {import('./scene.js').Scene3D} scene
   * @param {object} hooks
   *   onMove(state, result)   after every placement
   *   onGameOver(state)       no remaining piece fits
   *   evaluate(state)         return 'win' | 'fail' | null (mode rules)
   *   haptics                vibrate on placement (default false)
   */
  constructor(scene, hooks = {}) {
    this.scene = scene;
    this.hooks = hooks;
    this.canvas = scene.canvas;
    this._drag = null;
    this._busy = false;
    this._bridge = null;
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

  /**
   * Start a new game. config: { blockers, frozen, bombs, crystals, specials,
   * shapePool, moveLimit, mechanics }
   *   mechanics   boolean | undefined (explicit opt-in; default false).
   *               false/undefined = original Phase 1 clear logic
   *   bombs       [x, y] pairs to place as Bomb blocks (Phase 2)
   *   crystals    [x, y] pairs to place as Crystal blocks (Phase 2)
   *   specials    [x, y, effect] triples to place as Special blocks (Phase 2)
   */
  newGame(config = {}) {
    this.config = {
      blockers: config.blockers || [],
      frozen: config.frozen || [],
      bombs: config.bombs || [],
      crystals: config.crystals || [],
      specials: config.specials || [],
      shapePool: config.shapePool || null,
      moveLimit: config.moveLimit || null,
      mechanics: config.mechanics === true,
      seed: config.seed,
      rng: config.rng,
      mechanicsConfig: config.mechanicsConfig,
    };

    this.board = createBoard();
    for (const [x, y] of this.config.blockers) this.board[y][x] = { c: 0 };
    for (const [x, y] of this.config.frozen) this.board[y][x] = { f: 2 };

    // Phase 2 mechanics engine (one per game).
    this._bridge = null;
    if (this.config.mechanics) {
      this._bridge = new MechanicsBridge(this.board, {
        config: this.config.mechanicsConfig,
        seed: this.config.seed,
        rng: this.config.rng,
      });
      for (const [x, y] of this.config.bombs) this._bridge.spawnBomb(x, y);
      for (const [x, y] of this.config.crystals) this._bridge.spawnCrystal(x, y);
      for (const [x, y, effect] of this.config.specials) this._bridge.spawnSpecial(x, y, effect);
      this._bridge.onEvent((e) => this._onMechanicsEvent(e));
    }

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
    this._lastClearedCells = [];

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

  /** The Phase 2 engine instance (null when mechanics are off). */
  get mechanics() {
    return this._bridge?.engine ?? null;
  }

  /** Bridge to the underlying Phase 2 board (used by modes/tests). */
  get mechanicsBoard() {
    return this._bridge?.board ?? null;
  }

  /** Player-facing power-up hook (UI wiring is a further Phase 2 step). */
  activatePowerUp(type, target = null, color = undefined) {
    if (!this._bridge || this.over) return null;
    return this._bridge.activatePowerUp(type, target, color);
  }

  // ---------- internals ----------

  _collectLineSeeds(rows, cols) {
    const cells = new Set();
    for (const y of rows) for (let x = 0; x < BOARD_SIZE; x++) cells.add(`${x},${y}`);
    for (const x of cols) for (let y = 0; y < BOARD_SIZE; y++) cells.add(`${x},${y}`);
    const seeds = [];
    for (const key of cells) {
      const [x, y] = key.split(',').map(Number);
      const b = this._bridge.board.getCell(x, y);
      if (b && !b.destroyed) seeds.push(b);
    }
    return seeds;
  }

  _onMechanicsEvent(e) {
    const scene = this.scene;
    if (e.type === 'blockDestroyed') {
      this._lastClearedCells.push([e.pos.x, e.pos.y]);
      const hex = e.animation?.colorHint
        ? (PHASE2_HEX[e.animation.colorHint] ?? 0xffffff)
        : (e.kind === 'crystal' ? 0xdcf6ff : e.kind === 'bomb' ? 0xff8a3c : e.kind === 'ice' ? 0xbfe8ff : 0xffffff);
      scene.fxDestroyCell(e.pos.x, e.pos.y, hex, e.animation?.intensity ?? 1);
    } else if (e.type === 'blockDamaged') {
      scene.fxIceChip(e.pos.x, e.pos.y, e.animation?.intensity ?? 1);
    } else if (e.type === 'comboTriggered') {
      scene.fxShake(Math.min(0.8, (e.animation?.intensity ?? 0.6) + 0.2));
    } else if (e.type === 'specialTriggered') {
      scene.fxShockwave(e.origin.x, e.origin.y, 0xffd27f, e.animation?.intensity ?? 1);
    } else if (e.type === 'powerUpActivated') {
      if (e.target) scene.fxShockwave(e.target.x, e.target.y, 0xffe08a, e.animation?.intensity ?? 1);
    }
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
    const engine = this._bridge?.engine ?? null;
    const preBoard = this.board.map((row) => row.slice()); // snapshot for FX colours
    let placed, clear, points, comboNow;

    if (engine) {
      // ---- Phase 2 path: the engine is the clear authority ----
      placed = placePiece(this.board, piece.shape.cells, x, y, piece.colour);
      if (!placed) {
        this.scene.returnToTray(this.scene.traySlots[idx]);
        return;
      }
      const { rows, cols } = findClears(this.board);
      const lines = rows.length + cols.length;
      points = placed.length;
      this._lastClearedCells = [];
      if (lines > 0) {
        const seeds = this._collectLineSeeds(rows, cols);
        const res = this._bridge.resolveMatch(seeds);
        clear = {
          rowsCleared: rows.length,
          colsCleared: cols.length,
          lines,
          removed: res.blocksCleared,
          frozenBroken: this._bridge.stats.iceDestroyed,
          frozenCracked: this._bridge.stats.iceCracked,
          cells: this._lastClearedCells.slice(),
        };
        points += res.scoreGained;
        comboNow = this._bridge.engine.comboValue;
        this.maxCombo = Math.max(this.maxCombo, this._bridge.engine.maxCombo);
      } else {
        this._bridge.noteQuietMove();
        clear = { rowsCleared: 0, colsCleared: 0, lines: 0, removed: 0, frozenBroken: 0, frozenCracked: 0, cells: [] };
        comboNow = this._bridge.engine.comboValue;
      }
      this.combo = comboNow;
      this.rowsCleared += clear.rowsCleared;
      this.colsCleared += clear.colsCleared;
      this.frozenBroken += clear.frozenBroken;
      this.totalLines += clear.lines;
    } else {
      // ---- Phase 1 path: original applyMove (logic.js) ----
      const result = applyMove(this.board, piece.shape.cells, x, y, piece.colour, this.combo);
      if (!result) {
        this.scene.returnToTray(this.scene.traySlots[idx]);
        return;
      }
      placed = result.placed;
      clear = result.clear;
      points = result.points;
      comboNow = result.combo;
      this.combo = comboNow;
      this.maxCombo = Math.max(this.maxCombo, comboNow);
      this.rowsCleared += clear.rowsCleared;
      this.colsCleared += clear.colsCleared;
      this.frozenBroken += clear.frozenBroken;
      this.totalLines += clear.lines;
    }

    this._busy = true;
    this.movesUsed++;
    this.score += points;

    // Remove the used piece from the tray scene.
    const group = this.scene.traySlots[idx];
    group.visible = false;
    this.tray[idx] = null;

    // Animate: pop the placed blocks.
    this.scene.animatePlace(placed, piece.colour);
    if (clear.lines > 0) {
      audio.clear(comboNow);
      if (clear.frozenBroken > 0) audio.frozen();
      if (!engine) {
        // Phase 1-only FX: particle bursts + shrink for cleared cells.
        this.scene.animateClear(clear.cells, preBoard);
      }
      // Re-sync after the animation finishes (both paths).
      setTimeout(() => this.scene.syncBoard(this.board), 200);
    } else {
      audio.place();
    }
    if (navigator.vibrate && this.hooks.haptics) {
      navigator.vibrate(clear.lines > 0 ? [20, 30, 20] : 12);
    }

    this.hooks.onMove?.(this.state, {
      placed,
      clear,
      combo: comboNow,
      points,
    });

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

  /** End, release DOM listeners and the mechanics bridge. */
  destroy() {
    this.end();
    this.canvas.removeEventListener('pointerdown', this._hDown);
    window.removeEventListener('pointermove', this._hMove);
    window.removeEventListener('pointerup', this._hUp);
    window.removeEventListener('pointercancel', this._hCancel);
    this._bridge?.destroy();
    this._bridge = null;
  }
}
