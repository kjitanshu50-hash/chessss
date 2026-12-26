// BLOCKVERSE — core board logic (pure, no rendering dependencies).
// This module is intentionally framework-free so it can be unit-tested in Node
// and reused by both Classic and Adventure modes.

export const BOARD_SIZE = 8;

// Cell encoding:
//   0                -> empty
//   { c: n }         -> filled with colour index n (normal block)
//   { f: 2 }         -> frozen block with 2 layers (needs 2 line clears)
//   { f: 1 }         -> frozen block with 1 layer left (cracked)

export function createBoard() {
  return Array.from({ length: BOARD_SIZE }, () => new Array(BOARD_SIZE).fill(0));
}

export function inBounds(x, y) {
  return x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE;
}

export function isEmpty(board, x, y) {
  return inBounds(x, y) && board[y][x] === 0;
}

/**
 * Can `shape` (array of [dx,dy] offsets) be placed with its origin at (x,y)?
 * A placement is valid when every cell is inside the board and empty.
 */
export function canPlace(board, shape, x, y) {
  for (const [dx, dy] of shape) {
    if (!isEmpty(board, x + dx, y + dy)) return false;
  }
  return true;
}

/**
 * Place a piece on the board. Returns the list of placed [x,y] cells,
 * or null if the placement is invalid (board is left untouched).
 */
export function placePiece(board, shape, x, y, colour) {
  if (!canPlace(board, shape, x, y)) return null;
  const placed = [];
  for (const [dx, dy] of shape) {
    board[y + dy][x + dx] = { c: colour };
    placed.push([x + dx, y + dy]);
  }
  return placed;
}

/**
 * Find all complete rows and columns. A line is complete when every cell
 * is occupied (frozen cells count as occupied).
 */
export function findClears(board) {
  const rows = [];
  const cols = [];
  for (let y = 0; y < BOARD_SIZE; y++) {
    let full = true;
    for (let x = 0; x < BOARD_SIZE; x++) {
      if (board[y][x] === 0) { full = false; break; }
    }
    if (full) rows.push(y);
  }
  for (let x = 0; x < BOARD_SIZE; x++) {
    let full = true;
    for (let y = 0; y < BOARD_SIZE; y++) {
      if (board[y][x] === 0) { full = false; break; }
    }
    if (full) cols.push(x);
  }
  return { rows, cols };
}

/**
 * Clear the given rows/columns. Normal blocks are removed; frozen blocks
 * lose one layer per clear that touches them (2 -> 1 -> removed).
 * Returns statistics used for scoring, objectives and effects.
 */
export function clearLines(board, rows, cols) {
  const cells = new Set();
  for (const y of rows) for (let x = 0; x < BOARD_SIZE; x++) cells.add(x + ',' + y);
  for (const x of cols) for (let y = 0; y < BOARD_SIZE; y++) cells.add(x + ',' + y);

  let removed = 0;
  let frozenBroken = 0;   // frozen cells fully destroyed
  let frozenCracked = 0;  // frozen cells that lost a layer but survive
  const clearedCells = [];

  for (const key of cells) {
    const [x, y] = key.split(',').map(Number);
    const cell = board[y][x];
    if (cell === 0) continue;
    clearedCells.push([x, y]);
    if (cell.f !== undefined) {
      if (cell.f <= 1) {
        board[y][x] = 0;
        removed++;
        frozenBroken++;
      } else {
        board[y][x] = { f: cell.f - 1 };
        frozenCracked++;
      }
    } else {
      board[y][x] = 0;
      removed++;
    }
  }

  return {
    rowsCleared: rows.length,
    colsCleared: cols.length,
    lines: rows.length + cols.length,
    removed,
    frozenBroken,
    frozenCracked,
    cells: clearedCells,
  };
}

/**
 * Game-over check: is there ANY placement for ANY of the given shapes?
 */
export function anyMovePossible(board, shapes) {
  for (const shape of shapes) {
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        if (canPlace(board, shape, x, y)) return true;
      }
    }
  }
  return false;
}

/**
 * Scoring model (shared by both modes):
 *   - +1 point per cell placed
 *   - line clears: 100 points per line, multiplied by (combo + 1)
 *   - multi-line bonus: +100 per extra line beyond the first
 *   - frozen blocks destroyed: +25 each
 */
export function scorePlacement({ cellsPlaced, lines, combo, frozenBroken = 0 }) {
  let points = cellsPlaced;
  if (lines > 0) {
    points += lines * 100 * (combo + 1);
    if (lines > 1) points += (lines - 1) * 100;
  }
  points += frozenBroken * 25;
  return points;
}

/**
 * Apply a placement to the board and resolve clears.
 * Returns a full result object describing what happened.
 */
export function applyMove(board, shape, x, y, colour, combo) {
  const placed = placePiece(board, shape, x, y, colour);
  if (!placed) return null;

  const { rows, cols } = findClears(board);
  const clear = clearLines(board, rows, cols);
  const newCombo = clear.lines > 0 ? combo + 1 : 0;
  const points = scorePlacement({
    cellsPlaced: placed.length,
    lines: clear.lines,
    combo,
    frozenBroken: clear.frozenBroken,
  });

  return {
    placed,
    rows,
    cols,
    clear,
    combo: newCombo,
    points,
  };
}
