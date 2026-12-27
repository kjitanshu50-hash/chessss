"""
BLOCKVERSE Phase 3 — 8x8 board primitives.

The board is a tuple of `rows` integers, one bitmask per row (bit 0 = column 0).
Tuples make board states hashable, which the constructive solver relies on.

Only classic mechanics are modelled here:
  * placement with no overlap and no overhang
  * full row / full column clear
  * top-out (no piece in the tray fits anywhere)

There is deliberately NO code for bombs, rockets, frozen cells, colour matches
or power-ups. Per the Phase 1/2 status given by the project owner, none of those
exist yet, so no level in this campaign may depend on them.
"""

from __future__ import annotations

from typing import Iterable, List, Optional, Sequence, Tuple

Board = Tuple[int, ...]

ROWS = 8
COLS = 8
FULL_ROW = (1 << COLS) - 1
EMPTY: Board = tuple(0 for _ in range(ROWS))


def board_from_strings(lines: Sequence[str]) -> Board:
    """Build a board from 8 strings of 8 chars ('1' = occupied, '0' = free)."""
    if len(lines) != ROWS:
        raise ValueError(f"expected {ROWS} rows, got {len(lines)}")
    out = []
    for i, line in enumerate(lines):
        if len(line) != COLS:
            raise ValueError(f"row {i} must be {COLS} chars, got {len(line)}")
        if set(line) - {"0", "1"}:
            raise ValueError(f"row {i} may only contain '0'/'1'")
        mask = 0
        for c, ch in enumerate(line):
            if ch == "1":
                mask |= 1 << c
        out.append(mask)
    return tuple(out)


def board_to_strings(board: Board) -> List[str]:
    return ["".join("1" if board[r] >> c & 1 else "0" for c in range(COLS)) for r in range(ROWS)]


def board_from_cells(cells: Iterable[Tuple[int, int]]) -> Board:
    rows = list(EMPTY)
    for r, c in cells:
        rows[r] |= 1 << c
    return tuple(rows)


def cells_of(board: Board) -> List[Tuple[int, int]]:
    return [(r, c) for r in range(ROWS) for c in range(COLS) if board[r] >> c & 1]


def filled_count(board: Board) -> int:
    return sum(bin(row).count("1") for row in board)


def open_count(board: Board) -> int:
    return ROWS * COLS - filled_count(board)


def is_empty(board: Board) -> bool:
    return not any(board)


def full_lines(board: Board) -> Tuple[List[int], List[int]]:
    """Return (full_row_indices, full_col_indices)."""
    rows = [r for r in range(ROWS) if board[r] == FULL_ROW]
    col_mask = 0
    for r in range(ROWS):
        for c in range(COLS):
            if board[r] >> c & 1:
                col_mask |= 1 << c
                break
    cols = []
    if len(rows) < ROWS:
        # recompute properly (the loop above only tracks "has any filled cell")
        pass
    cols = []
    for c in range(COLS):
        if all(board[r] >> c & 1 for r in range(ROWS)):
            cols.append(c)
    return rows, cols


def has_complete_line(board: Board) -> bool:
    rows, cols = full_lines(board)
    return bool(rows or cols)


def can_place(board: Board, cells: Sequence[Tuple[int, int]], r0: int, c0: int) -> bool:
    for dr, dc in cells:
        r, c = r0 + dr, c0 + dc
        if r < 0 or r >= ROWS or c < 0 or c >= COLS:
            return False
        if board[r] >> c & 1:
            return False
    return True


def place(board: Board, piece: dict, r0: int, c0: int) -> Tuple[Board, int, List[int], List[int]]:
    """
    Place a piece and resolve line clears.

    Returns (new_board, lines_cleared, cleared_rows, cleared_cols).
    All full rows and columns clear simultaneously (one placement can clear up
    to 2 lines here; 3+ requires an already-full cross, which the validator
    forbids at level start but which play can create).
    """
    rows = list(board)
    for dr, dc in piece["cells"]:
        rows[r0 + dr] |= 1 << (c0 + dc)
    board2 = tuple(rows)
    full_rows, full_cols = full_lines(board2)
    cleared = len(full_rows) + len(full_cols)
    if not cleared:
        return board2, 0, [], []
    rows = [[c for c in range(COLS) if board2[r] >> c & 1] for r in range(ROWS)]
    for r in full_rows:
        rows[r] = []
    for c in full_cols:
        for r in range(ROWS):
            if c in rows[r]:
                rows[r].remove(c)
    new_board = tuple(sum(1 << c for c in row_cells) for row_cells in rows)
    return new_board, cleared, full_rows, full_cols


def placements(board: Board, piece: dict) -> List[Tuple[int, int]]:
    """All legal top-left anchors for a piece on this board."""
    out = []
    for r0 in range(ROWS - piece["height"] + 1):
        for c0 in range(COLS - piece["width"] + 1):
            if can_place(board, piece["cells"], r0, c0):
                out.append((r0, c0))
    return out


def any_fits(board: Board, piece_ids: Sequence[str], registry: dict) -> bool:
    return any(placements(board, registry[pid]) for pid in piece_ids)


def free_components(board: Board) -> List[int]:
    """Sizes of 4-connected free regions, largest first."""
    seen = [[False] * COLS for _ in range(ROWS)]
    sizes = []
    for sr in range(ROWS):
        for sc in range(COLS):
            if board[sr] >> sc & 1 or seen[sr][sc]:
                continue
            stack = [(sr, sc)]
            seen[sr][sc] = True
            size = 0
            while stack:
                r, c = stack.pop()
                size += 1
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < ROWS and 0 <= nc < COLS and not seen[nr][nc] and not (board[nr] >> nc & 1):
                        seen[nr][nc] = True
                        stack.append((nr, nc))
            sizes.append(size)
    return sorted(sizes, reverse=True)


def line_threats(board: Board) -> dict:
    """
    Describe how close each line is to completing. This is the signal that
    separates a solver that reacts from one that plans:

      one_away     lines missing exactly one cell
      two_away     lines missing exactly two cells
      aligned      the largest group of lines that are one-away AND share the
                   same gap position, i.e. a gap that a single long piece can
                   plug. This is exactly how a triple clear is set up.

    Because lines are axis-aligned, an "aligned" row group is a column of gaps
    waiting for one vertical bar, and vice versa.
    """
    one_away = 0
    two_away = 0
    rows_by_gap_col: dict = {}
    cols_by_gap_row: dict = {}
    for r in range(ROWS):
        gaps = [c for c in range(COLS) if not (board[r] >> c & 1)]
        if len(gaps) == 1:
            one_away += 1
            rows_by_gap_col[gaps[0]] = rows_by_gap_col.get(gaps[0], 0) + 1
        elif len(gaps) == 2:
            two_away += 1
    for c in range(COLS):
        gaps = [r for r in range(ROWS) if not (board[r] >> c & 1)]
        if len(gaps) == 1:
            one_away += 1
            cols_by_gap_row[gaps[0]] = cols_by_gap_row.get(gaps[0], 0) + 1
        elif len(gaps) == 2:
            two_away += 1
    aligned = max([0] + list(rows_by_gap_col.values()) + list(cols_by_gap_row.values()))
    # Every PAIR of same-gap rows is a potential double; proving that partial
    # progress pays is what lets the solver climb toward a triple instead of
    # only rewarding the finished structure.
    pairs = 0
    for counts in (rows_by_gap_col, cols_by_gap_row):
        for k in counts.values():
            if k >= 2:
                pairs += k * (k - 1) // 2
    return {"one_away": one_away, "two_away": two_away, "aligned": aligned, "aligned_pairs": pairs}


def fragmentation(board: Board) -> float:
    """
    0.0 = one clean free region, 1.0 = shattered into single cells.

    High fragmentation is what makes a level feel unfair: the board looks empty
    but nothing large fits. It is a real, computable difficulty component.
    """
    comps = free_components(board)
    if not comps:
        return 1.0
    total = sum(comps)
    singles = sum(1 for s in comps if s == 1)
    return min(1.0, (singles + max(0, len(comps) - 1) * 0.5) / max(1, total / 4))


def unplaceable_cells(board: Board, piece_ids: Sequence[str], registry: dict) -> int:
    """Free cells that are not covered by ANY legal placement of the given pieces."""
    if not any_fits(board, piece_ids, registry):
        return open_count(board)
    covered = set()
    for pid in piece_ids:
        p = registry[pid]
        for r0, c0 in placements(board, p):
            for dr, dc in p["cells"]:
                covered.add((r0 + dr, c0 + dc))
    all_free = {(r, c) for r in range(ROWS) for c in range(COLS) if not (board[r] >> c & 1)}
    return len(all_free - covered)


def largest_piece_size(piece_ids: Sequence[str], registry: dict) -> int:
    return max(registry[pid]["size"] for pid in piece_ids)


def legal_piece_count(board: Board, piece_ids: Sequence[str], registry: dict) -> int:
    return sum(1 for pid in piece_ids if placements(board, registry[pid]))


def compactness(board: Board) -> float:
    """
    0.0 = mass hugging the floor/edges, 1.0 = mass floating in the middle.
    Used only by the constructive solver's heuristic, never by scoring.
    """
    cells = cells_of(board)
    if not cells:
        return 0.0
    total = 0.0
    for r, c in cells:
        total += (r / (ROWS - 1)) * 0.6 + (abs(c - (COLS - 1) / 2) / ((COLS - 1) / 2)) * 0.4
    return total / len(cells)


def parse_zones(raw: Optional[List[List[List[int]]]]) -> List[List[Tuple[int, int]]]:
    if not raw:
        return []
    return [[(r, c) for r, c in zone] for zone in raw]
