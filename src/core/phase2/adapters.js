/**
 * BLOCKVERSE — Phase 1 ↔ Phase 2 adapters (plain JS, JSDoc typed).
 *
 * Bridges Phase 1's classic board encoding (plain JS cells) and Phase 2's
 * IBoard / IBlock contract. The underlying cell object IS the IBlock: it is
 * wrapped in place the first time an adapter touches it, so a single object
 * serves both readers (Phase 1 rendering + Phase 2 engine).
 *
 * Cell encoding (additive over Phase 1, backward compatible):
 *   0                          empty
 *   { c: n }                   normal block — palette index n (0..7)
 *   { f: layers }              frozen / ice block — 2 layers at level setup
 *   { c: n, kind: 'bomb' }     Bomb block
 *   { c: n, kind: 'special', specialEffect }  Special block
 *   { kind: 'crystal' }        Crystal obstacle (no colour)
 *
 * The vendored engine never writes plain cells; all Phase 2-created blocks
 * go through Phase1Board.setCell (the 2D array is the single source of truth).
 *
 * Phase 2 is consumed via the compiled output in `.build/phase2/`
 * (`npm run build:phase2` — build artifact, gitignored, sources untouched).
 */
import { BlockColor, BlockKind } from '../../../.build/phase2/index.js';

let nextId = 0;
/** Monotonic id generator for wrapped cells. */
export function uid(prefix) {
  nextId += 1;
  return `${prefix}_${nextId}`;
}

/**
 * Palette → Phase 2 colour mapping. Teal and pink collide with Green / Red
 * respectively (the Phase 2 enum has no teal or pink). Display-hint only;
 * documented in the README.
 */
const PALETTE_TO_ENUM = [
  BlockColor.Red,    // 0 ruby
  BlockColor.Yellow, // 1 amber
  BlockColor.Green,  // 2 emerald
  BlockColor.Blue,   // 3 sapphire
  BlockColor.Purple, // 4 amethyst
  BlockColor.Green,  // 5 teal
  BlockColor.Orange, // 6 tangerine
  BlockColor.Red,    // 7 pink
];

const ENUM_TO_PALETTE = {
  [BlockColor.Red]: 0,
  [BlockColor.Yellow]: 1,
  [BlockColor.Green]: 2,
  [BlockColor.Blue]: 3,
  [BlockColor.Purple]: 4,
  [BlockColor.Orange]: 6,
};

export function paletteColorToPhase2(index) {
  const i = Math.max(0, Math.min(PALETTE_TO_ENUM.length - 1, Math.floor(index) || 0));
  return PALETTE_TO_ENUM[i];
}

export function phase2ColorToPalette(color) {
  if (!color) return 0;
  return ENUM_TO_PALETTE[color] ?? 0;
}

/** Hex color for FX bursts (Phase 2 color hint → Phase 1 palette). */
export function phase2ColorToHex(color) {
  const HEX = [0xe94560, 0xf5a623, 0x2ecc71, 0x3498db, 0x9b59b6, 0x1abc9c, 0xe67e22, 0xec87bf];
  return HEX[phase2ColorToPalette(color)] ?? 0xffffff;
}

/**
 * Ensure a cell from the classic 2D grid is a fully-formed IBlock.
 * Mutates the cell in place (identity is preserved). Returns the cell.
 */
function ensureCell(cell, x, y) {
  if (cell === 0 || cell == null) return null;
  if (cell.kind === undefined) {
    // Plain cell from Phase 1 ({ c: n } normal / { f: layers } frozen).
    if (cell.f !== undefined) {
      cell.kind = BlockKind.Ice;
      cell.id = uid('ice');
      cell.color = BlockColor.Blue; // display-only hint; Phase 1 has no ice colour
      cell.pos = { x, y };
      cell.iceLayers = cell.f;
      cell.bombRadius = 0;
      cell.specialEffect = null;
      cell.crystalIntegrity = 1;
      cell.destroyed = false;
      // `f` stays readable by Phase 1 logic (frozen detection) and stays
      // locked to iceLayers so they can never drift apart.
      Object.defineProperty(cell, 'f', {
        enumerable: true,
        configurable: true,
        get: () => cell.iceLayers,
        set: (v) => { cell.iceLayers = Math.max(0, Math.round(v)); },
      });
      return cell;
    }
    if (cell.k === 'crystal') {
      cell.kind = BlockKind.Crystal;
      cell.id = uid('crys');
      cell.color = null;
      cell.pos = { x, y };
      cell.iceLayers = 0;
      cell.bombRadius = 0;
      cell.specialEffect = null;
      cell.crystalIntegrity = cell.crystalIntegrity ?? 1;
      cell.destroyed = false;
      return cell;
    }
    if (cell.k === 'bomb') {
      cell.kind = BlockKind.Bomb;
      cell.id = uid('bomb');
      cell.color = paletteColorToPhase2(cell.c ?? 0);
      cell.pos = { x, y };
      cell.iceLayers = 0;
      cell.bombRadius = cell.bombRadius ?? 1;
      cell.specialEffect = null;
      cell.crystalIntegrity = 1;
      cell.destroyed = false;
      return cell;
    }
    if (cell.k === 'special') {
      cell.kind = BlockKind.Special;
      cell.id = uid('spec');
      cell.color = paletteColorToPhase2(cell.c ?? 0);
      cell.pos = { x, y };
      cell.iceLayers = 0;
      cell.bombRadius = 0;
      cell.specialEffect = cell.specialEffect ?? null;
      cell.crystalIntegrity = 1;
      cell.destroyed = false;
      return cell;
    }
    cell.kind = BlockKind.Normal;
    cell.id = uid('n');
    cell.color = paletteColorToPhase2(cell.c ?? 0);
    cell.pos = { x, y };
    cell.iceLayers = 0;
    cell.bombRadius = 0;
    cell.specialEffect = null;
    cell.crystalIntegrity = 1;
    cell.destroyed = false;
    return cell;
  }
  // Already wrapped — keep pos honest.
  cell.pos = { x, y };
  return cell;
}

/** IBoard over the real Phase 1 grid. */
export class Phase1Board {
  constructor(grid) {
    this.grid = grid;
    this.height = grid.length;
    this.width = grid[0]?.length ?? 0;
  }

  getCell(x, y) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return null;
    return ensureCell(this.grid[y][x], x, y);
  }

  setCell(x, y, block) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    if (block === null) {
      this.grid[y][x] = 0;
      return;
    }
    // Clear the previous cell if the block moved (shuffle / relocate).
    const old = block.pos;
    if (old && (old.x !== x || old.y !== y)) {
      if (this.grid[old.y]?.[old.x] === block) this.grid[old.y][old.x] = 0;
    }
    const cell = ensureCell(block, x, y);
    cell.pos = { x, y };
    this.grid[y][x] = cell;
  }

  removeBlock(block) {
    if (block && this.isWithinBounds(block.pos) && this.grid[block.pos.y]?.[block.pos.x] === block) {
      this.grid[block.pos.y][block.pos.x] = 0;
    }
    if (block) block.destroyed = true;
  }

  isWithinBounds(pos) {
    return pos.x >= 0 && pos.y >= 0 && pos.x < this.width && pos.y < this.height;
  }

  neighbors(pos) {
    const offsets = [
      { x: pos.x + 1, y: pos.y },
      { x: pos.x - 1, y: pos.y },
      { x: pos.x, y: pos.y + 1 },
      { x: pos.x, y: pos.y - 1 },
    ];
    const out = [];
    for (const o of offsets) {
      const b = this.getCell(o.x, o.y);
      if (b && !b.destroyed) out.push(b);
    }
    return out;
  }

  allBlocks() {
    const out = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const b = this.getCell(x, y);
        if (b && !b.destroyed) out.push(b);
      }
    }
    return out;
  }
}

// ---------- block factories (used by the game controller) ----------

export function makeBombCell(x, y, paletteIndex = 0, radius = 1) {
  return {
    id: uid('bomb'),
    kind: BlockKind.Bomb,
    color: paletteColorToPhase2(paletteIndex),
    pos: { x, y },
    iceLayers: 0,
    bombRadius: radius,
    specialEffect: null,
    crystalIntegrity: 1,
    destroyed: false,
    c: paletteIndex, // keep the palette index for the 3D renderer
  };
}

export function makeCrystalCell(x, y) {
  return {
    id: uid('crys'),
    kind: BlockKind.Crystal,
    color: null,
    pos: { x, y },
    iceLayers: 0,
    bombRadius: 0,
    specialEffect: null,
    crystalIntegrity: 1,
    destroyed: false,
  };
}

export function makeSpecialCell(x, y, effect, paletteIndex = 0) {
  return {
    id: uid('spec'),
    kind: BlockKind.Special,
    color: paletteColorToPhase2(paletteIndex),
    pos: { x, y },
    iceLayers: 0,
    bombRadius: 0,
    specialEffect: effect,
    crystalIntegrity: 1,
    destroyed: false,
    c: paletteIndex,
  };
}
