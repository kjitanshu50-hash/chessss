/**
 * BLOCKVERSE Phase 2 — Power-ups.
 *
 * Each power-up mutates board state through the same `resolveClear` primitive
 * (so bombs/ice/crystal/special interplay still applies) and emits a single
 * `powerUpActivated` event. Phase 1 only has to: (a) detect the player's
 * chosen target, (b) call `applyPowerUp`, (c) animate the returned event.
 */

import { BlockColor, GridPos, PowerUpType } from "../core/types.js";
import { IBlock, IBoard } from "../core/contracts.js";
import { EventBus } from "../core/events.js";
import { Rng } from "../core/rng.js";
import { ResolutionContext, cellsInRadius, resolveClear } from "./destruction.js";
import { BlockKind } from "../core/types.js";

export interface PowerUpResult {
  applied: boolean;
  reason?: string;
  clearedBlockIds: string[];
  scoreGained: number;
}

/**
 * Apply a power-up. `target` is required for targeted power-ups and ignored
 * for global ones (Shuffle, ComboBoost).
 */
export function applyPowerUp(
  type: PowerUpType,
  ctx: ResolutionContext,
  target?: GridPos | null,
  color?: BlockColor,
): PowerUpResult {
  const { board, bus } = ctx;
  const empty: PowerUpResult = {
    applied: false,
    clearedBlockIds: [],
    scoreGained: 0,
  };

  switch (type) {
    case PowerUpType.Detonator: {
      if (!target) return { ...empty, reason: "no target" };
      const block = board.getCell(target.x, target.y);
      if (!block) return { ...empty, reason: "empty cell" };
      const radius = block.kind === BlockKind.Bomb ? block.bombRadius : 1;
      const seeds: IBlock[] = [block];
      for (const p of cellsInRadius(board, target, radius)) {
        const b = board.getCell(p.x, p.y);
        if (b) seeds.push(b);
      }
      const res = resolveClear(seeds, { ...ctx, comboBoost: ctx.comboBoost, seedAuthority: "powerUp" });
      emitPowerUp(bus, type, target, res.clearedBlockIds);
      return {
        applied: true,
        clearedBlockIds: res.clearedBlockIds,
        scoreGained: res.scoreGained,
      };
    }

    case PowerUpType.Hammer: {
      if (!target) return { ...empty, reason: "no target" };
      const block = board.getCell(target.x, target.y);
      if (!block) return { ...empty, reason: "empty cell" };
      const res = resolveClear([block], { ...ctx, comboBoost: ctx.comboBoost, seedAuthority: "powerUp" });
      emitPowerUp(bus, type, target, res.clearedBlockIds);
      return {
        applied: true,
        clearedBlockIds: res.clearedBlockIds,
        scoreGained: res.scoreGained,
      };
    }

    case PowerUpType.Thaw: {
      if (!target) return { ...empty, reason: "no target" };
      const block = board.getCell(target.x, target.y);
      if (!block || block.kind !== BlockKind.Ice)
        return { ...empty, reason: "not ice" };
      const res = resolveClear([block], { ...ctx, comboBoost: ctx.comboBoost, seedAuthority: "powerUp" });
      emitPowerUp(bus, type, target, res.clearedBlockIds);
      return {
        applied: true,
        clearedBlockIds: res.clearedBlockIds,
        scoreGained: res.scoreGained,
      };
    }

    case PowerUpType.ColorBomb: {
      const useColor = color ?? pickColor(board, target);
      if (!useColor) return { ...empty, reason: "no color" };
      const seeds = board.allBlocks().filter((b) => b.color === useColor);
      if (seeds.length === 0) return { ...empty, reason: "no blocks of color" };
      const res = resolveClear(seeds, { ...ctx, comboBoost: ctx.comboBoost, seedAuthority: "powerUp" });
      emitPowerUp(bus, type, target ?? null, res.clearedBlockIds);
      return {
        applied: true,
        clearedBlockIds: res.clearedBlockIds,
        scoreGained: res.scoreGained,
      };
    }

    case PowerUpType.Shuffle: {
      shuffleBoard(board, ctx.rng);
      bus.emit({
        type: "powerUpActivated",
        powerUp: type,
        target: null,
        affectedBlockIds: board.allBlocks().map((b) => b.id),
        animation: { kind: "shockwave", radius: 2, intensity: 0.6, durationMs: 400 },
      });
      return { applied: true, clearedBlockIds: [], scoreGained: 0 };
    }

    case PowerUpType.ComboBoost:
      // Handled by the engine (the boost must persist across calls); the
      // engine intercepts this type and never reaches applyPowerUp.
      return { applied: false, reason: "handled by engine", clearedBlockIds: [], scoreGained: 0 };
  }
}

function emitPowerUp(
  bus: EventBus,
  type: PowerUpType,
  target: GridPos | null,
  ids: string[],
): void {
  bus.emit({
    type: "powerUpActivated",
    powerUp: type,
    target,
    affectedBlockIds: ids,
    animation: { kind: "explosion", radius: 1, intensity: 0.9, durationMs: 320 },
  });
}

function pickColor(board: IBoard, target?: GridPos | null): BlockColor | null {
  if (target) {
    const b = board.getCell(target.x, target.y);
    if (b && b.color) return b.color;
  }
  const first = board.allBlocks().find((b) => b.color);
  return first ? first.color : null;
}

/** Fisher–Yates over living blocks' positions; keeps the same block set. */
function shuffleBoard(board: IBoard, rng?: Rng): void {
  const blocks = board.allBlocks();
  const positions: GridPos[] = blocks.map((b) => ({ ...b.pos }));
  const r = rng ?? null;
  for (let i = positions.length - 1; i > 0; i--) {
    const j = r ? r.int(0, i) : Math.floor(Math.random() * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }
  blocks.forEach((b, i) => {
    b.pos = positions[i];
    board.setCell(b.pos.x, b.pos.y, b);
  });
}
