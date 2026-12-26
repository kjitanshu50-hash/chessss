/**
 * BLOCKVERSE Phase 2 — Integration contract.
 *
 * This file imports ONLY `./types`. It is intentionally dependency-free so
 * Phase 1 (3D foundation) can drop `types.ts` + `contracts.ts` into its own
 * branch and implement these interfaces with zero coupling to Phase 2 code.
 *
 * Integration rules (copy these into the Phase 1 hand-off):
 *   1. Phase 1's block representation MUST satisfy `IBlock`.
 *      For a Normal block, expose the Phase 2 fields at their defaults
 *      (iceLayers:0, bombRadius:0, specialEffect:null, crystalIntegrity:1,
 *      destroyed:false). A thin adapter wrapper is fine.
 *   2. Phase 1 MUST provide an `IBoard` that the engine can read/write.
 *   3. Phase 1 subscribes to events via `IGameEventSink` and plays the
 *      matching 3D animation described by `AnimationDescriptor`.
 *   4. Phase 2 NEVER reads or writes 3D / rendering state. It only mutates
 *      logical grid state and emits events.
 */

import {
  BlockColor,
  BlockKind,
  GridPos,
  PowerUpType,
} from "./types.js";

/** Effects a Phase 2 "Special" block can carry when it is cleared. */
export enum SpecialEffect {
  /** Clears the entire row it sits in. */
  LineClearHorizontal = "lineH",
  /** Clears the entire column it sits in. */
  LineClearVertical = "lineV",
  /** Clears both its row and column (a plus shape). */
  CrossClear = "cross",
  /** Clears every block of the same color on the board. */
  ColorClear = "colorClear",
  /** Spawns a Bomb block at its location. */
  BombSpawn = "bombSpawn",
}

/**
 * The minimal block model Phase 2 needs. Phase 1 implements this on its own
 * block object (or via an adapter). All fields are read/mutated by the engine.
 */
export interface IBlock {
  /** Stable unique id (engine uses it for event correlation). */
  readonly id: string;
  kind: BlockKind;
  /** null for colorless obstacles (e.g. Crystal). */
  color: BlockColor | null;
  /** Current grid address. The engine updates this on moves/resolves. */
  pos: GridPos;

  // ---- Phase 2 mutable state (defaults for Normal blocks) ----
  /** Remaining frozen layers; 0 = not ice / fully melted. */
  iceLayers: number;
  /** Explosion radius in cells for Bomb blocks; 0 otherwise. */
  bombRadius: number;
  /** Effect carried by a Special block; null otherwise. */
  specialEffect: SpecialEffect | null;
  /** 1 = intact crystal; can be chipped below 1 only by special clears. */
  crystalIntegrity: number;
  /** Engine sets true the moment it removes the block from play. */
  destroyed: boolean;
}

/**
 * The logical grid Phase 2 operates on. Phase 1 owns the rendering and
 * provides this view. The engine never assumes anything about 3D.
 */
export interface IBoard {
  readonly width: number;
  readonly height: number;

  /** Returns the block at (x,y) or null if empty/out of bounds. */
  getCell(x: number, y: number): IBlock | null;
  /** Places/overwrites a block (or clears the cell with null). */
  setCell(x: number, y: number, block: IBlock | null): void;
  /** Marks the block destroyed and removes it from the grid. */
  removeBlock(block: IBlock): void;
  isWithinBounds(pos: GridPos): boolean;
  /** Orthogonal (4-neighbour) living blocks. */
  neighbors(pos: GridPos): IBlock[];
  /** Every living block currently on the board. */
  allBlocks(): IBlock[];
}

/**
 * Tunable balance knobs. Keeping them here (not hardcoded in logic) lets
 * Phase 1/design tweak feel without touching mechanics code.
 */
export interface IMechanicsConfig {
  defaultBombRadius: number;
  defaultIceLayers: number;
  /** Per-combo step: multiplier = 1 + (combo-1)*comboStep. */
  comboStep: number;
  /** Combo resets if this many moves pass with no clear. */
  comboGraceMoves: number;
  /** Base score for a single block clear (before color/combo multipliers). */
  baseClearScore: number;
  /** Bonus score per extra block cleared in one chain. */
  chainBlockScore: number;
  /** Whether explosions chain into other bombs automatically. */
  chainBombs: boolean;
}

export const DEFAULT_MECHANICS_CONFIG: IMechanicsConfig = {
  defaultBombRadius: 1,
  defaultIceLayers: 2,
  comboStep: 0.5,
  comboGraceMoves: 1,
  baseClearScore: 10,
  chainBlockScore: 5,
  chainBombs: true,
};

/** Marker so a coordinate is intentionally "no target" (e.g. cancelled power-up). */
export const NO_TARGET: GridPos = { x: -1, y: -1 };

export type { BlockColor, BlockKind, GridPos, PowerUpType };
