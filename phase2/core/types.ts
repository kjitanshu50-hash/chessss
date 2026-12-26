/**
 * BLOCKVERSE Phase 2 — Shared primitive types.
 *
 * These types are engine-agnostic on purpose. Phase 1 (3D foundation) and
 * Phase 2 (mechanics) both depend ONLY on this file plus `contracts.ts`.
 * Neither phase imports the other's concrete classes, so they can be built
 * in parallel and merged without conflicts.
 *
 * Coordinate model: a 2D grid addressed by column (x) and row (y). Phase 1
 * maps this to its 3D world space (e.g. y-up). The mechanics engine never
 * assumes a Z axis — it stays a logical grid. If Phase 1 needs 3D stacking,
 * it owns that; the contract can be extended with a `layer` field later
 * behind a non-breaking optional.
 */

/** Standard block colors used for match-3 / color-clear mechanics. */
export enum BlockColor {
  Red = "red",
  Blue = "blue",
  Green = "green",
  Yellow = "yellow",
  Purple = "purple",
  Orange = "orange",
}

/** The category of a block. Phase 1 owns "classic" kinds; Phase 2 owns the rest. */
export enum BlockKind {
  /** A plain colored block placed by Phase 1. */
  Normal = "normal",
  /** Detonates in a radius when cleared/triggered (Phase 2). */
  Bomb = "bomb",
  /** Frozen block; needs N hits to melt through (Phase 2). */
  Ice = "ice",
  /** Indestructible obstacle; only special clears remove it (Phase 2). */
  Crystal = "crystal",
  /** Special effect block created by matches/power-ups (Phase 2). */
  Special = "special",
}

/** Grid cell address. Immutable. */
export interface GridPos {
  readonly x: number; // column, 0-based
  readonly y: number; // row, 0-based
}

/** A power-up that the player can activate. Phase 2 owns the *rules*; Phase 1 owns the UI. */
export enum PowerUpType {
  /** Detonate a chosen block like a bomb. */
  Detonator = "detonator",
  /** Destroy a single chosen block regardless of type. */
  Hammer = "hammer",
  /** Instantly melt one ice block. */
  Thaw = "thaw",
  /** Clear every block of one chosen color. */
  ColorBomb = "colorBomb",
  /** Rearrange the remaining blocks (no new spawns). */
  Shuffle = "shuffle",
  /** Temporarily makes the next clear count as a +1 combo. */
  ComboBoost = "comboBoost",
}

/** How a destruction should be visualized by Phase 1's 3D layer. */
export type AnimationKind =
  | "explosion" // bomb / detonator
  | "shatter" // crystal breaking
  | "melt" // ice losing a layer / fully melting
  | "implode" // vacuum pull toward a point
  | "sparkle" // special block pop
  | "shockwave" // combo wave
  | "pop"; // plain colored block clear

/**
 * A render-agnostic description of how to animate a destruction. Phase 1
 * reads this and plays the matching 3D effect; it never has to know *why*
 * the block was destroyed.
 */
export interface AnimationDescriptor {
  readonly kind: AnimationKind;
  /** Radius in grid cells the effect should visually fill (bombs, shockwaves). */
  readonly radius?: number;
  /** 0..1 visual intensity (scale of particle burst, shake, etc.). */
  readonly intensity?: number;
  /** Suggested duration in ms; Phase 1 may clamp to its own timings. */
  readonly durationMs?: number;
  /** Optional world-space-free hint for color tinting the effect. */
  readonly colorHint?: BlockColor;
}
