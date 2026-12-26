/**
 * BLOCKVERSE Phase 2 — Reference in-memory IBoard.
 *
 * A simple grid-backed implementation of `IBoard` used by the test suite and
 * as a reference for Phase 1's own board adapter. Phase 1 will likely back
 * this with its real 3D grid, but the *shape* of the operations is what
 * matters for integration.
 */

import { GridPos } from "./types.js";
import { IBlock, IBoard } from "./contracts.js";

export class MemoryBoard implements IBoard {
  readonly width: number;
  readonly height: number;
  private grid: (IBlock | null)[][];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.grid = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => null as IBlock | null),
    );
  }

  getCell(x: number, y: number): IBlock | null {
    if (!this.isWithinBounds({ x, y })) return null;
    return this.grid[y][x];
  }

  setCell(x: number, y: number, block: IBlock | null): void {
    if (!this.isWithinBounds({ x, y })) return;
    this.grid[y][x] = block;
    if (block) block.pos = { x, y };
  }

  removeBlock(block: IBlock): void {
    if (this.isWithinBounds(block.pos) && this.grid[block.pos.y][block.pos.x] === block) {
      this.grid[block.pos.y][block.pos.x] = null;
    }
    block.destroyed = true;
  }

  isWithinBounds(pos: GridPos): boolean {
    return pos.x >= 0 && pos.y >= 0 && pos.x < this.width && pos.y < this.height;
  }

  neighbors(pos: GridPos): IBlock[] {
    const offsets: GridPos[] = [
      { x: pos.x + 1, y: pos.y },
      { x: pos.x - 1, y: pos.y },
      { x: pos.x, y: pos.y + 1 },
      { x: pos.x, y: pos.y - 1 },
    ];
    const out: IBlock[] = [];
    for (const o of offsets) {
      const b = this.getCell(o.x, o.y);
      if (b && !b.destroyed) out.push(b);
    }
    return out;
  }

  allBlocks(): IBlock[] {
    const out: IBlock[] = [];
    for (let y = 0; y < this.height; y++)
      for (let x = 0; x < this.width; x++) {
        const b = this.grid[y][x];
        if (b && !b.destroyed) out.push(b);
      }
    return out;
  }
}

export function createMemoryBoard(width: number, height: number): MemoryBoard {
  return new MemoryBoard(width, height);
}
