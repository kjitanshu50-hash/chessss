/**
 * BLOCKVERSE Phase 2 — Engine (public API for Phase 1).
 *
 * Phase 1 owns the 3D world and the match detection. It calls this engine at
 * exactly two moments:
 *   1. When its matcher finds a group of matched blocks -> `resolveMatch`.
 *   2. When the player uses a power-up -> `activatePowerUp`.
 * And it subscribes to events once at startup -> `on`.
 *
 * The engine is the ONLY Phase 2 entry point Phase 1 needs to know about.
 */

import { BlockColor, GridPos, PowerUpType } from "./core/types.js";
import {
  IBlock,
  IBoard,
  IMechanicsConfig,
  DEFAULT_MECHANICS_CONFIG,
} from "./core/contracts.js";
import {
  EventBus,
  GameEvent,
  GameEventType,
} from "./core/events.js";
import { Rng, createRng } from "./core/rng.js";
import { ComboTracker } from "./mechanics/combo.js";
import {
  ResolutionContext,
  ResolutionResult,
  resolveClear,
} from "./mechanics/destruction.js";
import { PowerUpResult, applyPowerUp } from "./mechanics/powerups.js";

export class Phase2Engine {
  /** Subscribe to mechanics events (the channel to your 3D FX layer). */
  readonly bus = new EventBus();

  private readonly combo: ComboTracker;
  private comboBoost = false;

  constructor(
    private readonly board: IBoard,
    private readonly config: IMechanicsConfig = DEFAULT_MECHANICS_CONFIG,
    private readonly rng?: Rng,
  ) {
    this.combo = new ComboTracker(config);
  }

  // ---- Read-only state Phase 1 may want for HUD ----
  get comboValue(): number {
    return this.combo.value;
  }
  get multiplier(): number {
    return this.combo.multiplier();
  }
  get maxCombo(): number {
    return this.combo.max;
  }

  // ---- Event subscription passthrough ----
  on<E extends GameEvent>(type: E["type"], handler: (e: E) => void): () => void {
    return this.bus.on(type, handler);
  }

  private ctx(): ResolutionContext {
    return {
      board: this.board,
      bus: this.bus,
      combo: this.combo,
      config: this.config,
      rng: this.rng,
    };
  }

  /**
   * Resolve a match detected by Phase 1. `seeds` are the matched blocks.
   * Expands through bombs/ice/crystal/special and updates combo + score.
   */
  resolveMatch(seeds: IBlock[]): ResolutionResult {
    const boost = this.comboBoost;
    this.comboBoost = false;
    const ctx = this.ctx();
    ctx.comboBoost = boost;
    const res = resolveClear(seeds, ctx);
    if (res.blocksCleared === 0) this.combo.tickNoClear();
    return res;
  }

  /** Activate a player power-up. Targeted types need `target`; ColorBomb may need `color`. */
  activatePowerUp(
    type: PowerUpType,
    target?: GridPos | null,
    color?: BlockColor,
  ): PowerUpResult {
    if (type === PowerUpType.ComboBoost) {
      this.comboBoost = true;
      this.bus.emit({
        type: "powerUpActivated",
        powerUp: type,
        target: null,
        affectedBlockIds: [],
        animation: { kind: "sparkle", intensity: 0.8, durationMs: 250 },
      });
      return { applied: true, clearedBlockIds: [], scoreGained: 0 };
    }
    const boost = this.comboBoost;
    this.comboBoost = false;
    const ctx = this.ctx();
    ctx.comboBoost = boost;
    return applyPowerUp(type, ctx, target, color);
  }

  /** Call after a player move that produced no match (drives combo grace). */
  noteQuietMove(): void {
    this.combo.tickNoClear();
  }

  /** Force-reset the combo (e.g. on level restart). */
  resetCombo(): void {
    this.combo.reset();
    this.comboBoost = false;
  }
}

export { createRng };
export type { GameEventType };
