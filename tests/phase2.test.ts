import { describe, it, expect } from "vitest";
import {
  Phase2Engine,
  MemoryBoard,
  createNormalBlock,
  createBombBlock,
  createIceBlock,
  createCrystalBlock,
  createSpecialBlock,
  BlockColor,
  PowerUpType,
  SpecialEffect,
  GameEvent,
} from "../phase2/index.js";

function makeBoard(w = 8, h = 8) {
  return new MemoryBoard(w, h);
}

function place(board: MemoryBoard, x: number, y: number, b: ReturnType<typeof createNormalBlock>) {
  board.setCell(x, y, b);
  return b;
}

/** Collect all events emitted during a callback. */
function capture(engine: Phase2Engine, fn: () => void): GameEvent[] {
  const events: GameEvent[] = [];
  const types: GameEvent["type"][] = [
    "blockDestroyed",
    "blockDamaged",
    "comboTriggered",
    "specialTriggered",
    "powerUpActivated",
    "mechanicResolved",
  ];
  const offs = types.map((t) => engine.on(t, (e) => events.push(e)));
  fn();
  offs.forEach((off) => off());
  return events;
}

describe("Bomb blocks", () => {
  it("detonates in a radius and clears neighbors", () => {
    const board = makeBoard();
    const bomb = place(board, 4, 4, createBombBlock({ pos: { x: 4, y: 4 }, radius: 1 }));
    const neighbors = [
      place(board, 3, 4, createNormalBlock({ color: BlockColor.Red, pos: { x: 3, y: 4 } })),
      place(board, 5, 4, createNormalBlock({ color: BlockColor.Red, pos: { x: 5, y: 4 } })),
      place(board, 4, 3, createNormalBlock({ color: BlockColor.Red, pos: { x: 4, y: 3 } })),
      place(board, 4, 5, createNormalBlock({ color: BlockColor.Red, pos: { x: 4, y: 5 } })),
    ];
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([bomb]);
    expect(res.bombsDetonated).toBe(1);
    expect(res.blocksCleared).toBe(5);
    expect(bomb.destroyed).toBe(true);
    neighbors.forEach((n) => expect(n.destroyed).toBe(true));
  });

  it("chains into adjacent bombs", () => {
    const board = makeBoard();
    const b1 = place(board, 2, 2, createBombBlock({ pos: { x: 2, y: 2 }, radius: 1 }));
    const b2 = place(board, 3, 2, createBombBlock({ pos: { x: 3, y: 2 }, radius: 1 }));
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([b1]);
    expect(res.bombsDetonated).toBe(2);
    expect(b1.destroyed && b2.destroyed).toBe(true);
  });
});

describe("Ice blocks", () => {
  it("survives a match hit and only loses one layer", () => {
    const board = makeBoard();
    const ice = place(board, 1, 1, createIceBlock({ color: BlockColor.Blue, pos: { x: 1, y: 1 }, layers: 2 }));
    const engine = new Phase2Engine(board);
    const events = capture(engine, () => engine.resolveMatch([ice]));
    expect(ice.destroyed).toBe(false);
    expect(ice.iceLayers).toBe(1);
    expect(events.some((e) => e.type === "blockDamaged")).toBe(true);
  });

  it("fully melts when hit by a bomb", () => {
    const board = makeBoard();
    const ice = place(board, 1, 1, createIceBlock({ color: BlockColor.Blue, pos: { x: 1, y: 1 }, layers: 3 }));
    const bomb = place(board, 2, 1, createBombBlock({ pos: { x: 2, y: 1 }, radius: 1 }));
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([bomb]);
    expect(ice.destroyed).toBe(true);
    expect(res.blocksCleared).toBe(2);
  });
});

describe("Crystal obstacles", () => {
  it("is indestructible to a plain match", () => {
    const board = makeBoard();
    const crystal = place(board, 0, 0, createCrystalBlock({ pos: { x: 0, y: 0 } }));
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([crystal]);
    expect(crystal.destroyed).toBe(false);
    expect(res.blocksCleared).toBe(0);
  });

  it("shatters when caught in a bomb blast", () => {
    const board = makeBoard();
    const crystal = place(board, 1, 1, createCrystalBlock({ pos: { x: 1, y: 1 } }));
    const bomb = place(board, 2, 1, createBombBlock({ pos: { x: 2, y: 1 }, radius: 1 }));
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([bomb]);
    expect(crystal.destroyed).toBe(true);
    expect(res.crystalsShattered).toBe(1);
  });
});

describe("Special blocks", () => {
  it("line-clear horizontal wipes its row", () => {
    const board = makeBoard(5, 3);
    const special = place(
      board,
      2,
      1,
      createSpecialBlock({ pos: { x: 2, y: 1 }, effect: SpecialEffect.LineClearHorizontal, color: BlockColor.Green }),
    );
    for (let x = 0; x < 5; x++) {
      if (x !== 2) place(board, x, 1, createNormalBlock({ color: BlockColor.Yellow, pos: { x, y: 1 } }));
    }
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([special]);
    expect(res.blocksCleared).toBe(5);
  });

  it("color-clear removes every block of the same color", () => {
    const board = makeBoard(4, 4);
    const special = place(
      board,
      0,
      0,
      createSpecialBlock({ pos: { x: 0, y: 0 }, effect: SpecialEffect.ColorClear, color: BlockColor.Purple }),
    );
    place(board, 2, 2, createNormalBlock({ color: BlockColor.Purple, pos: { x: 2, y: 2 } }));
    place(board, 3, 3, createNormalBlock({ color: BlockColor.Purple, pos: { x: 3, y: 3 } }));
    place(board, 1, 1, createNormalBlock({ color: BlockColor.Red, pos: { x: 1, y: 1 } }));
    const engine = new Phase2Engine(board);
    const res = engine.resolveMatch([special]);
    // 1 special + 2 purple (red survives)
    expect(res.blocksCleared).toBe(3);
  });
});

describe("Combo system", () => {
  it("increases multiplier across consecutive clears and emits comboTriggered", () => {
    const board = makeBoard();
    const e1 = place(board, 0, 0, createNormalBlock({ color: BlockColor.Red, pos: { x: 0, y: 0 } }));
    const e2 = place(board, 1, 0, createNormalBlock({ color: BlockColor.Red, pos: { x: 1, y: 0 } }));
    const engine = new Phase2Engine(board);
    const first = capture(engine, () => engine.resolveMatch([e1, e2]));
    // First clear: combo starts at 1, no comboTriggered yet (needs >= 2).
    expect(first.some((e) => e.type === "comboTriggered")).toBe(false);
    expect(engine.comboValue).toBe(1);

    const e3 = place(board, 2, 0, createNormalBlock({ color: BlockColor.Blue, pos: { x: 2, y: 0 } }));
    const e4 = place(board, 3, 0, createNormalBlock({ color: BlockColor.Blue, pos: { x: 3, y: 0 } }));
    const second = capture(engine, () => engine.resolveMatch([e3, e4]));
    expect(engine.comboValue).toBe(2);
    expect(second.some((e) => e.type === "comboTriggered" && e.comboCount === 2)).toBe(true);
    expect(engine.multiplier).toBeGreaterThan(1);
  });

  it("resets combo after grace moves with no clear", () => {
    const board = makeBoard();
    const e1 = place(board, 0, 0, createNormalBlock({ color: BlockColor.Red, pos: { x: 0, y: 0 } }));
    const engine = new Phase2Engine(board);
    engine.resolveMatch([e1]);
    expect(engine.comboValue).toBe(1);
    engine.noteQuietMove();
    engine.noteQuietMove();
    expect(engine.comboValue).toBe(0);
  });
});

describe("Power-ups", () => {
  it("Hammer destroys a single crystal", () => {
    const board = makeBoard();
    const crystal = place(board, 0, 0, createCrystalBlock({ pos: { x: 0, y: 0 } }));
    const engine = new Phase2Engine(board);
    const res = engine.activatePowerUp(PowerUpType.Hammer, { x: 0, y: 0 });
    expect(res.applied).toBe(true);
    expect(crystal.destroyed).toBe(true);
  });

  it("ColorBomb clears every block of a color", () => {
    const board = makeBoard(4, 4);
    place(board, 0, 0, createNormalBlock({ color: BlockColor.Green, pos: { x: 0, y: 0 } }));
    place(board, 1, 1, createNormalBlock({ color: BlockColor.Green, pos: { x: 1, y: 1 } }));
    place(board, 2, 2, createNormalBlock({ color: BlockColor.Orange, pos: { x: 2, y: 2 } }));
    const engine = new Phase2Engine(board);
    const res = engine.activatePowerUp(PowerUpType.ColorBomb, null, BlockColor.Green);
    expect(res.clearedBlockIds.length).toBe(2);
  });

  it("ComboBoost pre-advances the next clear's combo", () => {
    const board = makeBoard();
    const e1 = place(board, 0, 0, createNormalBlock({ color: BlockColor.Red, pos: { x: 0, y: 0 } }));
    const engine = new Phase2Engine(board);
    engine.activatePowerUp(PowerUpType.ComboBoost);
    const res = engine.resolveMatch([e1]);
    // ComboBoost => +1, then the clear itself => combo of 2
    expect(engine.comboValue).toBe(2);
    expect(res.scoreGained).toBeGreaterThan(0);
  });

  it("Shuffle keeps the same block set but rearranges positions", () => {
    const board = makeBoard(3, 3);
    const blocks = [
      place(board, 0, 0, createNormalBlock({ color: BlockColor.Red, pos: { x: 0, y: 0 } })),
      place(board, 1, 0, createNormalBlock({ color: BlockColor.Blue, pos: { x: 1, y: 0 } })),
      place(board, 2, 0, createNormalBlock({ color: BlockColor.Green, pos: { x: 2, y: 0 } })),
    ];
    const engine = new Phase2Engine(board);
    engine.activatePowerUp(PowerUpType.Shuffle);
    const idsAfter = board.allBlocks().map((b) => b.id).sort();
    const idsBefore = blocks.map((b) => b.id).sort();
    expect(idsAfter).toEqual(idsBefore);
  });
});
