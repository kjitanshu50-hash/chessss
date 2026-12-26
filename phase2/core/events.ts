/**
 * BLOCKVERSE Phase 2 — Event system.
 *
 * The engine emits typed events as the SOLE channel of communication from
 * mechanics -> presentation. Phase 1 subscribes and animates. Nothing here
 * imports a renderer, so it is safe to ship alongside `contracts.ts`.
 */

import {
  AnimationDescriptor,
  BlockColor,
  BlockKind,
  GridPos,
  PowerUpType,
} from "./types.js";
import { SpecialEffect } from "./contracts.js";

/** A single block was removed from the board. */
export interface BlockDestroyedEvent {
  type: "blockDestroyed";
  blockId: string;
  pos: GridPos;
  color: BlockColor | null;
  kind: BlockKind;
  /** How Phase 1 should animate the removal. */
  animation: AnimationDescriptor;
  /** The mechanic that caused the removal (for analytics / sfx choice). */
  cause:
    | "match"
    | "bomb"
    | "iceMelt"
    | "crystal"
    | "special"
    | "powerUp"
    | "chain";
}

/** A block took damage but survived (ice layer lost, crystal chipped). */
export interface BlockDamagedEvent {
  type: "blockDamaged";
  blockId: string;
  pos: GridPos;
  kind: BlockKind;
  /** Ice: remaining frozen layers. Crystal: remaining integrity 0..1. */
  remaining: number;
  animation: AnimationDescriptor;
}

/** A combo milestone was reached. */
export interface ComboTriggeredEvent {
  type: "comboTriggered";
  comboCount: number;
  multiplier: number;
  scoreGained: number;
  animation: AnimationDescriptor;
}

export interface SpecialTriggeredEvent {
  type: "specialTriggered";
  effect: SpecialEffect;
  origin: GridPos;
  affectedBlockIds: string[];
  animation: AnimationDescriptor;
}

export interface PowerUpActivatedEvent {
  type: "powerUpActivated";
  powerUp: PowerUpType;
  /** Cell the player targeted, if any. */
  target: GridPos | null;
  affectedBlockIds: string[];
  animation: AnimationDescriptor;
}

/** Emitted once per resolution pass with a roll-up summary. */
export interface MechanicResolvedEvent {
  type: "mechanicResolved";
  blocksCleared: number;
  bombsDetonated: number;
  crystalsShattered: number;
  maxCombo: number;
  scoreGained: number;
  /** Ordered list of every block id removed in this pass (for FX sequencing). */
  clearedBlockIds: string[];
}

export type GameEvent =
  | BlockDestroyedEvent
  | BlockDamagedEvent
  | ComboTriggeredEvent
  | SpecialTriggeredEvent
  | PowerUpActivatedEvent
  | MechanicResolvedEvent;

export type GameEventType = GameEvent["type"];

type Handler<E extends GameEvent> = (event: E) => void;

/**
 * Minimal typed pub/sub. Phase 1 calls `on` once at startup and `emit` is
 * driven internally by the engine. `once` supports one-shot FX handshakes.
 */
export class EventBus {
  private handlers = new Map<GameEventType, Set<Handler<GameEvent>>>();

  on<E extends GameEvent>(type: E["type"], handler: Handler<E>): () => void {
    let set = this.handlers.get(type);
    if (!set) {
      set = new Set();
      this.handlers.set(type, set);
    }
    set.add(handler as Handler<GameEvent>);
    return () => set!.delete(handler as Handler<GameEvent>);
  }

  emit<E extends GameEvent>(event: E): void {
    const set = this.handlers.get(event.type);
    if (!set) return;
    for (const handler of set) (handler as Handler<E>)(event);
  }

  clear(): void {
    this.handlers.clear();
  }
}
