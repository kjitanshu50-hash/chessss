/**
 * BLOCKVERSE Phase 2 — Block factories.
 *
 * Helpers to construct `IBlock` instances for each Phase 2 kind. Phase 1 can
 * use these directly, or mirror the same field layout on its own block prefab.
 * The factory keeps `IBlock` field defaults consistent across both phases.
 */

import { BlockColor, BlockKind, GridPos } from "../core/types.js";
import {
  IBlock,
  IMechanicsConfig,
  SpecialEffect,
  DEFAULT_MECHANICS_CONFIG,
} from "../core/contracts.js";

let idCounter = 0;
/** Monotonic id generator; deterministic given creation order. */
export function nextBlockId(prefix = "b"): string {
  idCounter += 1;
  return `${prefix}_${idCounter}`;
}

export interface NormalBlockOpts {
  id?: string;
  color: BlockColor;
  pos: GridPos;
}

export function createNormalBlock(opts: NormalBlockOpts): IBlock {
  return {
    id: opts.id ?? nextBlockId("n"),
    kind: BlockKind.Normal,
    color: opts.color,
    pos: { ...opts.pos },
    iceLayers: 0,
    bombRadius: 0,
    specialEffect: null,
    crystalIntegrity: 1,
    destroyed: false,
  };
}

export interface BombBlockOpts {
  id?: string;
  color?: BlockColor;
  pos: GridPos;
  radius?: number;
  config?: IMechanicsConfig;
}

export function createBombBlock(opts: BombBlockOpts): IBlock {
  const cfg = opts.config ?? DEFAULT_MECHANICS_CONFIG;
  return {
    id: opts.id ?? nextBlockId("bomb"),
    kind: BlockKind.Bomb,
    color: opts.color ?? null,
    pos: { ...opts.pos },
    iceLayers: 0,
    bombRadius: opts.radius ?? cfg.defaultBombRadius,
    specialEffect: null,
    crystalIntegrity: 1,
    destroyed: false,
  };
}

export interface IceBlockOpts {
  id?: string;
  color: BlockColor;
  pos: GridPos;
  layers?: number;
  config?: IMechanicsConfig;
}

export function createIceBlock(opts: IceBlockOpts): IBlock {
  const cfg = opts.config ?? DEFAULT_MECHANICS_CONFIG;
  const layers = opts.layers ?? cfg.defaultIceLayers;
  return {
    id: opts.id ?? nextBlockId("ice"),
    kind: BlockKind.Ice,
    color: opts.color,
    pos: { ...opts.pos },
    iceLayers: layers,
    bombRadius: 0,
    specialEffect: null,
    crystalIntegrity: 1,
    destroyed: false,
  };
}

export interface CrystalBlockOpts {
  id?: string;
  pos: GridPos;
  /** 1 = needs a special clear; can be chipped by specials below 1. */
  integrity?: number;
}

export function createCrystalBlock(opts: CrystalBlockOpts): IBlock {
  return {
    id: opts.id ?? nextBlockId("crys"),
    kind: BlockKind.Crystal,
    color: null,
    pos: { ...opts.pos },
    iceLayers: 0,
    bombRadius: 0,
    specialEffect: null,
    crystalIntegrity: opts.integrity ?? 1,
    destroyed: false,
  };
}

export interface SpecialBlockOpts {
  id?: string;
  color?: BlockColor;
  pos: GridPos;
  effect: SpecialEffect;
}

export function createSpecialBlock(opts: SpecialBlockOpts): IBlock {
  return {
    id: opts.id ?? nextBlockId("spec"),
    kind: BlockKind.Special,
    color: opts.color ?? null,
    pos: { ...opts.pos },
    iceLayers: 0,
    bombRadius: 0,
    specialEffect: opts.effect,
    crystalIntegrity: 1,
    destroyed: false,
  };
}

/** True when the block is an obstacle that normal matches cannot remove. */
export function isObstacle(block: IBlock): boolean {
  return block.kind === BlockKind.Crystal;
}
