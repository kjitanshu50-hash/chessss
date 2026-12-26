/**
 * BLOCKVERSE — Phase 2 mechanics bridge.
 *
 * Thin orchestration layer over the vendored Phase 2 engine. It:
 *   - constructs one Phase2Engine + Phase1Board per game,
 *   - subscribes to engine events and accumulates per-move stats,
 *   - dispatches events to an observable FX sink supplied by the controller.
 *
 * No gameplay rules live here; the engine owns the mechanics.
 * Plain JS (JSDoc-typed) so the controller can be imported from Node tests.
 */
import { Phase2Engine, BlockKind, createRng } from '../../../.build/phase2/index.js';
import {
  Phase1Board,
  makeBombCell,
  makeCrystalCell,
  makeSpecialCell,
  phase2ColorToHex,
} from './adapters.js';

export class MechanicsBridge {
  constructor(grid, options = {}) {
    this.board = new Phase1Board(grid);
    const rng = options.rng ?? (options.seed !== undefined ? createRng(options.seed) : undefined);
    this.engine = new Phase2Engine(this.board, options.config ?? undefined, rng);
    this.stats = freshStats();
    this._eventHandlers = [];
    this._unsubscribers = [];

    this._unsubscribers.push(
      this.engine.on('blockDestroyed', (e) => {
        if (e.kind === BlockKind.Ice) this.stats.iceDestroyed += 1;
        if (e.kind === BlockKind.Crystal) this.stats.crystalsShattered += 1;
        this._emit(e);
      }),
      this.engine.on('blockDamaged', (e) => {
        if (e.kind === BlockKind.Ice) this.stats.iceCracked += 1;
        this._emit(e);
      }),
      this.engine.on('comboTriggered', (e) => this._emit(e)),
      this.engine.on('specialTriggered', (e) => this._emit(e)),
      this.engine.on('powerUpActivated', (e) => this._emit(e)),
      this.engine.on('mechanicResolved', (e) => this._emit(e)),
    );
  }

  /** Register an FX/observation sink. Handlers run synchronously. */
  onEvent(handler) {
    this._eventHandlers.push(handler);
    return () => {
      const i = this._eventHandlers.indexOf(handler);
      if (i >= 0) this._eventHandlers.splice(i, 1);
    };
  }

  _emit(e) {
    for (const h of this._eventHandlers) h(e);
  }

  _resetStats() {
    this.stats = freshStats();
  }

  /** Resolve a match found by the game. Returns the engine result. */
  resolveMatch(seeds) {
    this._resetStats();
    const res = this.engine.resolveMatch(seeds);
    this.stats.bombsDetonated = res.bombsDetonated;
    this.stats.crystalsShattered = res.crystalsShattered;
    this.stats.blocksCleared = res.blocksCleared;
    return res;
  }

  /** Activate a player power-up. */
  activatePowerUp(type, target = null, color = undefined) {
    this._resetStats();
    return this.engine.activatePowerUp(type, target, color);
  }

  noteQuietMove() {
    this._resetStats();
    this.engine.noteQuietMove();
  }

  resetCombo() {
    this.engine.resetCombo();
  }

  /** Convenience spawners used by level setup (additive config). */
  spawnBomb(x, y, paletteIndex = 0, radius = 1) {
    const block = makeBombCell(x, y, paletteIndex, radius);
    this.board.setCell(x, y, block);
    return block;
  }

  spawnCrystal(x, y) {
    const block = makeCrystalCell(x, y);
    this.board.setCell(x, y, block);
    return block;
  }

  spawnSpecial(x, y, effect, paletteIndex = 0) {
    const block = makeSpecialCell(x, y, effect, paletteIndex);
    this.board.setCell(x, y, block);
    return block;
  }

  /** Remove an event sink subscription and release engine listeners. */
  destroy() {
    this._eventHandlers.length = 0;
    for (const off of this._unsubscribers) off();
    this._unsubscribers = [];
  }
}

function freshStats() {
  return { iceDestroyed: 0, iceCracked: 0, crystalsShattered: 0, bombsDetonated: 0, blocksCleared: 0 };
}

export { phase2ColorToHex };
