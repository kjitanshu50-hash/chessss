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
  findClears, clearLines, BOARD_SIZE,
} from './logic.js';
import { dealTray, PALETTE } from './pieces.js';
import { audio } from './audio.js';
import { MechanicsBridge } from './phase2/bridge.js';
import {
  materializeLevel, initProgress, applyPlacement, zoneRemovedByClear,
  isComplete, isFailed, awardStars,
} from './campaign.js';
import { PIECES } from '../data/campaign.js';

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
    // Phase 3 campaign mode: config.campaign carries the raw level record
    // (see src/data/campaign.js). Everything else is Phase 1/2 behaviour.
    this._campaign = null;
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

    if (config.campaign) {
      // ---- Phase 3 campaign path ----
      // Accept the raw bundled record (validated + normalized) or an
      // already-materialized record from src/core/campaign.js.
      const lvl = (config.campaign.sequence && config.campaign.grid && config.campaign.objective)
        ? config.campaign
        : materializeLevel(config.campaign);
      this._campaign = {
        level: lvl,
        cursor: 0,
        progress: initProgress(),
        outcome: null,       // { verdict: 'win'|'fail', reason } (null until decided)
        gameOver: false,     // engine over (reason set) — used by mode evaluate
      };
      this.config.moveLimit = lvl.maxPieces;
      for (let y = 0; y < BOARD_SIZE; y++) {
        for (let x = 0; x < BOARD_SIZE; x++) {
          if (lvl.grid[y][x] === 1) this.board[y][x] = { c: 0 };
        }
      }
      this.tray = this._campaignTray();
    } else {
      for (const [x, y] of this.config.blockers) this.board[y][x] = { c: 0 };
      for (const [x, y] of this.config.frozen) this.board[y][x] = { f: 2 };
      this.tray = dealTray(this.config.shapePool);
    }

    // Phase 2 mechanics engine (one per game; never for campaign levels).
    this._bridge = null;
    if (this.config.mechanics && !this._campaign) {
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

    const zones = this._campaign ? this._campaign.level.objective.zones : null;
    this.scene.syncBoard(this.board, zones);
    this.scene.setTray(this.tray, this._campaign ? 0 : null);
    this.scene.dealIn();
    this.scene.hideGhost();
  }

  /** Campaign tray: upcoming window (cursor..cursor+2), deterministic. */
  _campaignTray() {
    const lvl = this._campaign.level;
    const cursor = this._campaign.cursor;
    const tray = [];
    for (let i = 0; i < 3; i++) {
      const idx = cursor + i;
      const pid = lvl.sequence[idx];
      if (!pid) { tray.push(null); continue; }
      tray.push({
        pieceId: pid,
        shape: { cells: PIECES[pid].cells },
        colour: (Math.abs(this._hash(pid)) % PALETTE.length),
        sequenceIndex: idx,
      });
    }
    return tray;
  }

  _hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }

  get state() {
    const state = {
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
    if (this._campaign) {
      const c = this._campaign;
      const p = c.progress;
      const outcome = c.outcome;
      const completed = outcome && outcome.verdict === 'win';
      const stars = completed ? awardStars(c.level.stars, p.piecesPlaced, p.linesCleared, true) : 0;
      state.campaign = {
        level: c.level,
        outcome,
        stars,
        linesCleared: p.linesCleared,
        rowsCleared: p.rowsCleared,
        colsCleared: p.colsCleared,
        piecesUsed: p.piecesPlaced,
        maxPieces: c.level.maxPieces,
        piecesLeft: Math.max(0, c.level.maxPieces - p.piecesPlaced),
        maxCombo: p.maxCombo,
        perfectClears: p.perfectClears,
        multiLineCount: p.multiLineEvents.filter((n) => n >= (c.level.objective.lines || 2)).length,
        zoneViolations: p.zoneViolations,
        zoneClearedCount: p.zoneCleared.size,
        zoneTotal: c.level.objective.zones.length,
        curCombo: p.curCombo,
        objective: c.level.objective,
        objectiveText: c.level.ux.objectiveText || c.level.title,
        tipText: c.level.ux.tipText || null,
      };
    }
    return state;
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
    // Campaign levels: only the next piece is playable (strict sequence).
    if (this._campaign && idx !== 0) return;
    e.preventDefault();
    const group = this.scene.traySlots[idx];
    this._drag = { idx, group, cell: null, valid: false };
    group.scale.setScalar(1.0); // full board size while dragging
    audio.pick();
    this.canvas.setPointerCapture?.(e.pointerId);
  }

  _onMove(e) {
    if (!this._drag || (this._campaign && this._drag.idx !== 0)) return;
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
    // Campaign levels: the strict-sequence contract is enforced at the
    // single chokepoint so it holds regardless of entry point.
    if (this._campaign && idx !== 0) return;
    const piece = this.tray[idx];
    const engine = this._bridge?.engine ?? null;
    const preBoard = this.board.map((row) => row.slice()); // snapshot for FX colours
    let placed, clear, points, comboNow;

    // ---- Phase 3 campaign path ----
    if (this._campaign) return this._placeCampaign(idx, x, y, piece, preBoard);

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
      try { navigator.vibrate(clear.lines > 0 ? [20, 30, 20] : 12); } catch (_) { /* haptics are best-effort */ }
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

  /**
   * Phase 3 campaign placement: classic placement + objective tracking.
   * Uses the shared production rules (logic.js) for placement, line detection
   * and clearing; progress/win/fail logic lives in src/core/campaign.js and
   * is replayed by the witness tests through this same code path.
   */
  _placeCampaign(idx, x, y, piece, preBoard) {
    if (!piece || this.over) return;
    if (this._busy) return;
    const campaign = this._campaign;
    const level = campaign.level;

    // Legality (re-verified, not assumed from the ghost).
    if (!canPlace(this.board, piece.shape.cells, x, y)) return;

    const cells = piece.shape.cells.map(([dx, dy]) => [x + dx, y + dy]);
    const placed = placePiece(this.board, piece.shape.cells, x, y, piece.colour);
    if (!placed) {
      this.scene.returnToTray(this.scene.traySlots[idx]);
      return;
    }

    const { rows, cols } = findClears(this.board);
    const lines = rows.length + cols.length;
    const removed = clearLines(this.board, rows, cols);
    const cellsRemoved = removed.cells; // [[x,y], ...] cleared by this placement

    const zoneRemoved = zoneRemovedByClear(preBoard, rows, cols, level.objective.zones);
    const boardEmptyAfter = this.board.every((row) => row.every((c) => c === 0));

    const progress = applyPlacement(campaign.progress, level.objective, {
      cells,
      lines,
      rows,
      cols,
      boardAfterEmpty: boardEmptyAfter,
      zoneRemoved,
    });
    campaign.progress = progress;
    this.movesUsed++;
    campaign.cursor = this.movesUsed;

    // Consume the piece + shift the tray window (deterministic, strict).
    this.tray = this._campaignTray();
    this.scene.setTray(this.tray, 0);

    this._busy = true;

    // Animate placement (+ clear FX if any), consistent with Phase 1.
    this.scene.animatePlace(placed, piece.colour);
    if (lines > 0) {
      audio.clear(0);
      this.scene.animateClear(cellsRemoved, preBoard);
      setTimeout(() => this.scene.syncBoard(this.board, level.objective.zones), 200);
    } else {
      audio.place();
    }
    if (navigator.vibrate && this.hooks.haptics) {
      try { navigator.vibrate(lines > 0 ? [20, 30, 20] : 12); } catch (_) { /* haptics are best-effort */ }
    }

    // Outcome is decided synchronously and mirrored in state.
    const outcome = this._campaignOutcome(level, progress);
    campaign.outcome = outcome;

    this.hooks.onMove?.(this.state, {
      placed,
      clear: { rowsCleared: rows.length, colsCleared: cols.length, lines, removed: removed.removed, cells: cellsRemoved },
      combo: progress.curCombo,
      points: 0,
    });

    if (outcome && outcome.verdict === 'win') {
      this.over = true;
      campaign.gameOver = true;
      this._busy = false;
      this.hooks.onEnd?.('win', this.state);
      return;
    }
    if (outcome && outcome.verdict === 'fail') {
      this.over = true;
      campaign.gameOver = true;
      this._busy = false;
      this.hooks.onEnd?.('fail', this.state);
      return;
    }

    this._busy = false;
  }

  /** Pure outcome computation for a campaign level. */
  _campaignOutcome(level, progress) {
    // 1) hard failures (mirror Phase 3 objectives.is_failed)
    if (isFailed(level.objective, progress)) {
      if (level.objective.type === 'KEEP_ZONE_EMPTY' && progress.zoneViolations > 0) {
        return { verdict: 'fail', reason: 'zone-intrusion' };
      }
      if (level.objective.type === 'EXACT_LINES' && progress.linesCleared > level.objective.target) {
        return { verdict: 'fail', reason: 'over-cleared' };
      }
      if (progress.toppedOut) return { verdict: 'fail', reason: 'top-out' };
      return { verdict: 'fail', reason: 'objective-failed' };
    }
    // 2) completion
    if (isComplete(level.objective, progress)) {
      return { verdict: 'win', reason: 'objective-complete' };
    }
    // 3) piece budget exhausted
    if (progress.piecesPlaced >= level.maxPieces) {
      return { verdict: 'fail', reason: 'budget-exhausted' };
    }
    // 4) the current piece does not fit anywhere
    const cursor = this._campaign?.cursor ?? 0;
    const pid = level.sequence[cursor];
    if (pid) {
      const cells = PIECES[pid].cells;
      if (!this._anyPlacementFits(cells)) {
        return { verdict: 'fail', reason: 'top-out' };
      }
    }
    return null;
  }

  /** Does any anchor for `cells` place legally on the current board? */
  _anyPlacementFits(cells) {
    const shape = { cells };
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        if (canPlace(this.board, shape.cells, x, y)) return true;
      }
    }
    return false;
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
