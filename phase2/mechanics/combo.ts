/**
 * BLOCKVERSE Phase 2 — Combo system.
 *
 * Tracks consecutive successful clears and exposes a score multiplier. The
 * combo survives a short grace window (configurable) so a single "quiet" move
 * between chains does not harshly reset the player's streak.
 */

import { IMechanicsConfig } from "../core/contracts.js";

export class ComboTracker {
  private count = 0;
  private grace = 0;
  private best = 0;

  constructor(private readonly cfg: IMechanicsConfig) {}

  /** Current combo length (0 before any clear). */
  get value(): number {
    return this.count;
  }

  /** Highest combo observed this session. */
  get max(): number {
    return this.best;
  }

  /** Multiplier applied to score for the current combo. */
  multiplier(): number {
    return 1 + Math.max(0, this.count - 1) * this.cfg.comboStep;
  }

  /** Call when a clear happens: advances the combo and returns the new multiplier. */
  registerClear(): number {
    this.count += 1;
    if (this.count > this.best) this.best = this.count;
    this.grace = this.cfg.comboGraceMoves;
    return this.multiplier();
  }

  /** Call after a player move that produced NO clear. */
  tickNoClear(): void {
    if (this.grace > 0) {
      this.grace -= 1;
      return;
    }
    this.reset();
  }

  reset(): void {
    this.count = 0;
    this.grace = 0;
  }
}
