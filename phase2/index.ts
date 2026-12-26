/**
 * BLOCKVERSE Phase 2 — Public API barrel.
 *
 * Import everything Phase 2 exposes from here:
 *   import { Phase2Engine, createMemoryBoard, BlockKind, ... } from "blockverse-phase2";
 *
 * Phase 1 only needs `Phase2Engine` + the types/contracts. The rest (factories,
 * combo, destruction, power-ups) is provided for convenience and testing.
 */

// Contract + types (safe to share with Phase 1 verbatim)
export * from "./core/types.js";
export {
  IBlock,
  IBoard,
  IMechanicsConfig,
  DEFAULT_MECHANICS_CONFIG,
  SpecialEffect,
  NO_TARGET,
} from "./core/contracts.js";
export {
  EventBus,
  GameEvent,
  GameEventType,
  BlockDestroyedEvent,
  BlockDamagedEvent,
  ComboTriggeredEvent,
  SpecialTriggeredEvent,
  PowerUpActivatedEvent,
  MechanicResolvedEvent,
} from "./core/events.js";
export { Rng, createRng } from "./core/rng.js";

// Engine
export { Phase2Engine } from "./engine.js";

// Mechanics building blocks
export {
  createNormalBlock,
  createBombBlock,
  createIceBlock,
  createCrystalBlock,
  createSpecialBlock,
  nextBlockId,
  isObstacle,
} from "./mechanics/blocks.js";
export { ComboTracker } from "./mechanics/combo.js";
export {
  resolveClear,
  cellsInRadius,
  ClearAuthority,
  ResolutionContext,
  ResolutionResult,
} from "./mechanics/destruction.js";
export { applyPowerUp, PowerUpResult } from "./mechanics/powerups.js";

// Reference in-memory board (used by tests; Phase 1 can adapt it or ignore)
export { createMemoryBoard, MemoryBoard } from "./core/memoryBoard.js";
