/**
 * BLOCKVERSE Phase 2 — Destruction resolver.
 *
 * Given a set of "seed" blocks that Phase 1 has decided are cleared (a match,
 * a power-up target, etc.), this expands the clear through the Phase 2
 * mechanics:
 *   - Bomb blocks detonate, clearing a radius and CHAINING into other bombs.
 *   - Ice blocks take one layer of damage per hit; they only fully clear when
 *     the clearing authority can melt them (bomb/special/power-up).
 *   - Crystal obstacles are indestructible to plain matches but shatter to
 *     bomb/special/power-up authority.
 *   - Special blocks fire their effect, which enqueues more targets.
 *
 * Nothing here touches rendering. Every removal emits a `blockDestroyed`
 * (or `blockDamaged`) event carrying an `AnimationDescriptor` so Phase 1 can
 * play the right 3D effect.
 */

import { BlockColor, BlockKind, GridPos } from "../core/types.js";
import {
  IBlock,
  IBoard,
  IMechanicsConfig,
  SpecialEffect,
} from "../core/contracts.js";
import { EventBus } from "../core/events.js";
import { Rng } from "../core/rng.js";
import { ComboTracker } from "./combo.js";

/** Who authorized a given block's removal — drives the canDestroy policy. */
export type ClearAuthority = "match" | "bomb" | "special" | "powerUp";

export interface ResolutionContext {
  board: IBoard;
  bus: EventBus;
  combo: ComboTracker;
  config: IMechanicsConfig;
  /** When true, the next clear counts as one extra combo step. */
  comboBoost?: boolean;
  /** Optional deterministic RNG (used for shuffle / random targeting). */
  rng?: Rng;
  /** Authority applied to the initial `seeds` (defaults to "match"). */
  seedAuthority?: ClearAuthority;
}

export interface ResolutionResult {
  clearedBlockIds: string[];
  blocksCleared: number;
  bombsDetonated: number;
  crystalsShattered: number;
  maxCombo: number;
  scoreGained: number;
}

/** Destruction policy: can `authority` remove `block` entirely? */
function canDestroy(block: IBlock, authority: ClearAuthority): boolean {
  switch (block.kind) {
    case BlockKind.Crystal:
      // Only overwhelming force breaks crystals.
      return authority !== "match";
    case BlockKind.Ice:
      // Matches only chip a layer; bombs/specials/power-ups melt fully.
      return authority !== "match";
    default:
      return true;
  }
}

export function cellsInRadius(
  board: IBoard,
  center: GridPos,
  radius: number,
): GridPos[] {
  const out: GridPos[] = [];
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dy = -radius; dy <= radius; dy++) {
      if (dx === 0 && dy === 0) continue;
      const p = { x: center.x + dx, y: center.y + dy };
      if (board.isWithinBounds(p)) out.push(p);
    }
  }
  return out;
}

/** Targets produced by firing a Special block's effect at `origin`. */
function specialTargets(
  board: IBoard,
  origin: IBlock,
  effect: SpecialEffect,
): GridPos[] {
  const targets: GridPos[] = [];
  const add = (x: number, y: number) => {
    const p = { x, y };
    if (board.isWithinBounds(p)) targets.push(p);
  };
  switch (effect) {
    case SpecialEffect.LineClearHorizontal:
      for (let x = 0; x < board.width; x++) add(x, origin.pos.y);
      break;
    case SpecialEffect.LineClearVertical:
      for (let y = 0; y < board.height; y++) add(origin.pos.x, y);
      break;
    case SpecialEffect.CrossClear:
      for (let x = 0; x < board.width; x++) add(x, origin.pos.y);
      for (let y = 0; y < board.height; y++) add(origin.pos.x, y);
      break;
    case SpecialEffect.ColorClear: {
      const color: BlockColor | null = origin.color;
      for (const b of board.allBlocks())
        if (b.color === color) targets.push({ ...b.pos });
      break;
    }
    case SpecialEffect.BombSpawn:
      // No extra targets; the engine will convert origin into a Bomb.
      break;
  }
  return targets;
}

/**
 * Resolve a clear starting from `seeds`. Pure with respect to rendering;
 * mutates board state and emits events only.
 */
export function resolveClear(
  seeds: IBlock[],
  ctx: ResolutionContext,
): ResolutionResult {
  const { board, bus, combo, config } = ctx;
  const result: ResolutionResult = {
    clearedBlockIds: [],
    blocksCleared: 0,
    bombsDetonated: 0,
    crystalsShattered: 0,
    maxCombo: combo.value,
    scoreGained: 0,
  };

  const queue: Array<{ block: IBlock; authority: ClearAuthority }> = [];
  const seen = new Set<string>();
  const enqueue = (b: IBlock | null, authority: ClearAuthority) => {
    if (!b || b.destroyed || seen.has(b.id)) return;
    seen.add(b.id);
    queue.push({ block: b, authority });
  };

  const seedAuth: ClearAuthority = ctx.seedAuthority ?? "match";
  for (const s of seeds) enqueue(s, seedAuth);

  while (queue.length > 0) {
    const { block, authority } = queue.shift()!;
    if (block.destroyed) continue;

    // --- Ice: damage first, only clear when authority can melt ---
    if (block.kind === BlockKind.Ice && block.iceLayers > 0) {
      if (authority === "match") {
        block.iceLayers -= 1;
        bus.emit({
          type: "blockDamaged",
          blockId: block.id,
          pos: { ...block.pos },
          kind: block.kind,
          remaining: block.iceLayers,
          animation: {
            kind: "melt",
            intensity: 1 - block.iceLayers / config.defaultIceLayers,
            durationMs: 260,
            colorHint: block.color ?? undefined,
          },
        });
        continue; // survives this pass
      }
      // Melted by overwhelming force: fall through to destroy.
    }

    // --- Crystal: only shatter under non-match authority ---
    if (block.kind === BlockKind.Crystal) {
      if (!canDestroy(block, authority)) continue; // indestructible to plain matches
      block.crystalIntegrity = 0;
      result.crystalsShattered += 1;
      bus.emit({
        type: "blockDestroyed",
        blockId: block.id,
        pos: { ...block.pos },
        color: null,
        kind: block.kind,
        cause: authority === "bomb" ? "bomb" : "crystal",
        animation: { kind: "shatter", intensity: 1, durationMs: 420 },
      });
      board.removeBlock(block);
      result.blocksCleared += 1;
      result.clearedBlockIds.push(block.id);
      continue;
    }

    // --- Bomb: detonate and chain ---
    if (block.kind === BlockKind.Bomb) {
      result.bombsDetonated += 1;
      bus.emit({
        type: "blockDestroyed",
        blockId: block.id,
        pos: { ...block.pos },
        color: block.color,
        kind: block.kind,
        cause: "bomb",
        animation: {
          kind: "explosion",
          radius: block.bombRadius,
          intensity: 1,
          durationMs: 360,
        },
      });
      board.removeBlock(block);
      result.blocksCleared += 1;
      result.clearedBlockIds.push(block.id);

      const blast = cellsInRadius(board, block.pos, block.bombRadius);
      for (const p of blast) {
        const target = board.getCell(p.x, p.y);
        if (target && !target.destroyed) {
          enqueue(target, ctx.config.chainBombs ? "bomb" : "match");
        }
      }
      continue;
    }

    // --- Special: fire effect, then clear ---
    if (block.kind === BlockKind.Special && block.specialEffect) {
      const effect = block.specialEffect;
      const targets = specialTargets(board, block, effect);
      for (const p of targets) enqueue(board.getCell(p.x, p.y), "special");

      const affected = targets
        .map((p) => board.getCell(p.x, p.y))
        .filter((b): b is IBlock => !!b && !b.destroyed)
        .map((b) => b.id);

      bus.emit({
        type: "specialTriggered",
        effect,
        origin: { ...block.pos },
        affectedBlockIds: affected,
        animation: {
          kind:
            effect === SpecialEffect.ColorClear ? "sparkle" : "shockwave",
          radius: 1,
          intensity: 1,
          durationMs: 300,
        },
      });
      // BombSpawn converts the origin into a bomb instead of clearing it.
      if (effect === SpecialEffect.BombSpawn) {
        block.kind = BlockKind.Bomb;
        block.bombRadius = config.defaultBombRadius;
        block.specialEffect = null;
        block.color = block.color ?? null;
        seen.delete(block.id); // allow it to detonate later
        continue;
      }
    }

    // --- Default clear (Normal / Special / melted Ice) ---
    const animKind =
      block.kind === BlockKind.Ice
        ? "melt"
        : block.kind === BlockKind.Special
          ? "sparkle"
          : "pop";
    bus.emit({
      type: "blockDestroyed",
      blockId: block.id,
      pos: { ...block.pos },
      color: block.color,
      kind: block.kind,
      cause:
        authority === "bomb"
          ? "bomb"
          : authority === "special"
            ? "special"
            : block.kind === BlockKind.Ice
              ? "iceMelt"
              : "match",
      animation: {
        kind: animKind,
        intensity: 1,
        durationMs: 220,
        colorHint: block.color ?? undefined,
      },
    });
    board.removeBlock(block);
    result.blocksCleared += 1;
    result.clearedBlockIds.push(block.id);
  }

  // --- Scoring + combo ---
  if (result.blocksCleared > 0) {
    if (ctx.comboBoost) combo.registerClear(); // ComboBoost pre-advances
    const multiplier = combo.registerClear();
    const raw =
      result.blocksCleared * config.baseClearScore +
      (result.blocksCleared - 1) * config.chainBlockScore;
    const score = Math.round(raw * multiplier);
    result.scoreGained = score;
    result.maxCombo = combo.value;

    if (combo.value >= 2) {
      bus.emit({
        type: "comboTriggered",
        comboCount: combo.value,
        multiplier,
        scoreGained: score,
        animation: {
          kind: "shockwave",
          radius: Math.min(combo.value, 4),
          intensity: Math.min(combo.value / 5, 1),
          durationMs: 300,
        },
      });
    }
  }

  bus.emit({
    type: "mechanicResolved",
    blocksCleared: result.blocksCleared,
    bombsDetonated: result.bombsDetonated,
    crystalsShattered: result.crystalsShattered,
    maxCombo: result.maxCombo,
    scoreGained: result.scoreGained,
    clearedBlockIds: result.clearedBlockIds,
  });

  return result;
}
