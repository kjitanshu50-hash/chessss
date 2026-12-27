"""
BLOCKVERSE Phase 3 — Initial-board archetypes.

WHY THIS FILE EXISTS
--------------------
With classic-only mechanics (place, clear lines, top-out) there are exactly four
things an author can vary:

    1. the starting board            <- this file
    2. the piece sequence            <- sequences.py
    3. the objective                 <- objectives.py
    4. the piece budget              <- specs.py

The starting board is the strongest of the four. A pre-filled board needs no new
mechanic: it is just `initialGrid` occupancy, i.e. the board is loaded with some
cells already filled instead of all zeros. It costs Phase 1 one line of code
("load occupancy from level data instead of zeroing") and it buys the campaign
200 distinct-feeling puzzles instead of 200 variations of an empty square.

Every archetype is a pure function of (rng, intensity) -> set of cells, so the
whole campaign is reproducible from a seed. `realize()` then enforces the
fairness invariants every starting board must satisfy.
"""

from __future__ import annotations

import random
from typing import Callable, Dict, List, Set, Tuple

from . import grid

Cell = Tuple[int, int]
R, C = grid.ROWS, grid.COLS


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def _clear_lines(cells: Set[Cell], rng: random.Random) -> Set[Cell]:
    """Remove one cell from any complete row/column. A starting board with a
    completed line is ambiguous (does it auto-clear on load?), so it is never
    allowed to exist."""
    cells = set(cells)
    for r in range(R):
        row = [c for c in range(C) if (r, c) in cells]
        if len(row) == C:
            cells.discard((r, rng.choice(row)))
    for c in range(C):
        col = [r for r in range(R) if (r, c) in cells]
        if len(col) == R:
            cells.discard((rng.choice(col), c))
    return cells


def _scale(intensity: float, lo: float, hi: float) -> float:
    return lo + (hi - lo) * max(0.0, min(1.0, intensity))


# ---------------------------------------------------------------------------
# Archetypes
# ---------------------------------------------------------------------------
def empty(rng: random.Random, t: float) -> Set[Cell]:
    """No pre-fill. The baseline: pure piece-sequence and objective difficulty."""
    return set()


def scattered(rng: random.Random, t: float) -> Set[Cell]:
    """Loose gravel across the board. Teaches players to work around debris."""
    n = int(_scale(t, 4, 26))
    return set(rng.sample([(r, c) for r in range(R) for c in range(C)], n))


def clustered(rng: random.Random, t: float) -> Set[Cell]:
    """Organic blobs. Creates awkward concave holes without naming an 'obstacle'."""
    blobs = int(_scale(t, 2, 5))
    size = int(_scale(t, 3, 7))
    cells: Set[Cell] = set()
    for _ in range(blobs):
        r, c = rng.randrange(R), rng.randrange(C)
        for _ in range(size):
            cells.add((r, c))
            dr, dc = rng.choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
            r, c = max(0, min(R - 1, r + dr)), max(0, min(C - 1, c + dc))
    return cells


def near_full(rng: random.Random, t: float) -> Set[Cell]:
    """Dense board with narrow slots. The pressure comes from lack of air."""
    n = int(_scale(t, 26, 44))
    return set(rng.sample([(r, c) for r in range(R) for c in range(C)], n))


def banded_rows(rng: random.Random, t: float) -> Set[Cell]:
    """Some rows almost complete. Forces the player to finish a row on purpose."""
    band_rows = max(1, int(_scale(t, 1, 4)))
    rows = rng.sample(range(R), band_rows)
    cells: Set[Cell] = set()
    for r in rows:
        gaps = rng.sample(range(C), max(1, int(_scale(1 - t, 3, 1))))
        cells |= {(r, c) for c in range(C) if c not in gaps}
    return cells


def banded_cols(rng: random.Random, t: float) -> Set[Cell]:
    """Column twin of `banded_rows`. Column pressure reads very differently."""
    band_cols = max(1, int(_scale(t, 1, 4)))
    cols = rng.sample(range(C), band_cols)
    cells: Set[Cell] = set()
    for c in cols:
        gaps = rng.sample(range(R), max(1, int(_scale(1 - t, 3, 1))))
        cells |= {(r, c) for r in range(R) if r not in gaps}
    return cells


def diagonal_scar(rng: random.Random, t: float) -> Set[Cell]:
    """Diagonal bands. Diagonals are the worst fit for axis-aligned pieces."""
    width = max(1, int(_scale(t, 1, 3)))
    cells: Set[Cell] = set()
    for r in range(R):
        for c in range(C):
            if ((r + c) % 5) < width:
                cells.add((r, c))
    return cells


def corner_stacks(rng: random.Random, t: float) -> Set[Cell]:
    """L-shaped mass in each corner. Classic opening pressure, very readable."""
    size = int(_scale(t, 1, 3))
    cells: Set[Cell] = set()
    for (br, bc) in ((0, 0), (0, C - 1), (R - 1, 0), (R - 1, C - 1)):
        dr = 1 if br == 0 else -1
        dc = 1 if bc == 0 else -1
        for i in range(size + 1):
            for j in range(size + 1):
                if i + j <= size:
                    cells.add((br + i * dr, bc + j * dc))
    return cells


def pillars(rng: random.Random, t: float) -> Set[Cell]:
    """Vertical pillars with a notch. Punishes horizontal players, rewards vertical fills."""
    n = int(_scale(t, 2, 5))
    cols = rng.sample(range(C), n)
    notch_row = rng.randrange(1, R - 1)
    cells: Set[Cell] = set()
    for c in cols:
        for r in range(R):
            if r != notch_row:
                cells.add((r, c))
    return cells


def checker(rng: random.Random, t: float) -> Set[Cell]:
    """Alternating cells. Maximum fragmentation per filled cell."""
    parity = rng.randrange(2)
    keep = _scale(t, 0.35, 1.0)
    cells = {(r, c) for r in range(R) for c in range(C) if (r + c) % 2 == parity}
    cells = {x for x in cells if rng.random() < keep}
    return cells


def frame(rng: random.Random, t: float) -> Set[Cell]:
    """Border ring, thinner at low intensity. Leaves a hard-to-use interior."""
    depth = 1 if t < 0.5 else 2
    cells = set()
    for r in range(R):
        for c in range(C):
            if r < depth or r >= R - depth or c < depth or c >= C - depth:
                cells.add((r, c))
    return cells


def ring(rng: random.Random, t: float) -> Set[Cell]:
    """Inner ring around the centre. The centre stays open as bait."""
    lo = 2 if t < 0.6 else 1
    hi = 5 if t < 0.6 else 6
    cells = set()
    for r in range(R):
        for c in range(C):
            on = (r in (lo, hi) and lo <= c <= hi) or (c in (lo, hi) and lo <= r <= hi)
            if on:
                cells.add((r, c))
    return cells


def quadrants(rng: random.Random, t: float) -> Set[Cell]:
    """Each quadrant gets its own partial block. Symmetric, reads as 'intentional'."""
    cells: Set[Cell] = set()
    block = int(_scale(t, 2, 3))
    for qr in (0, 4):
        for qc in (0, 4):
            anchor = [(qr, qc), (qr + 3, qc), (qr, qc + 3), (qr + 3, qc + 3)][rng.randrange(4)]
            for i in range(block + 1):
                for j in range(block + 1):
                    r, c = anchor[0] + i, anchor[1] + j
                    if 0 <= r < R and 0 <= c < C and rng.random() < 0.8:
                        cells.add((r, c))
    return cells


def center_mass(rng: random.Random, t: float) -> Set[Cell]:
    """A lump in the middle. Splits the board and blocks long pieces."""
    radius = _scale(t, 1.0, 2.6)
    cells = {(r, c) for r in range(R) for c in range(C)
             if abs(r - 3.5) + abs(c - 3.5) <= radius * 2}
    return {x for x in cells if rng.random() < 0.85}


def staircase(rng: random.Random, t: float) -> Set[Cell]:
    """Descending stair. Rewards players who read the shape instead of the cells."""
    height = int(_scale(t, 2, 6))
    cells: Set[Cell] = set()
    for c in range(C):
        for r in range(max(0, height + c - C), height + c):
            if 0 <= r < R:
                cells.add((r, c))
    return cells


def twin_towers(rng: random.Random, t: float) -> Set[Cell]:
    """Two thick towers rising from the floor."""
    width = 2 if t < 0.5 else 3
    height = int(_scale(t, 3, 7))
    a, b = rng.sample(range(0, C - width), 2)
    cells = set()
    for c in range(a, a + width):
        for r in range(R - height, R):
            cells.add((r, c))
    for c in range(b, b + width):
        for r in range(R - height, R):
            cells.add((r, c))
    return cells


def hollow_core(rng: random.Random, t: float) -> Set[Cell]:
    """Dense shell, empty 3x3 core. The core is the only comfortable landing zone."""
    cells = set()
    for r in range(R):
        for c in range(C):
            if 2 <= r <= 4 and 2 <= c <= 4:
                continue
            if rng.random() < _scale(t, 0.25, 0.6):
                cells.add((r, c))
    return cells


def zigzag(rng: random.Random, t: float) -> Set[Cell]:
    """A serpentine path of filled cells."""
    thick = 1 if t < 0.55 else 2
    cells = set()
    r = 0
    for c in range(C):
        band = 2 if (c // 2) % 2 == 0 else 5
        for i in range(thick):
            for rr in (band + i, r):
                if 0 <= rr < R:
                    cells.add((rr, c))
    return cells


def dense_edge(rng: random.Random, t: float) -> Set[Cell]:
    """Weight pushed to two opposite edges; the middle lane stays open."""
    rows = range(R) if rng.random() < 0.5 else range(C)
    cells = set()
    for i in list(rows)[:2] + list(rows)[-2:]:
        for j in range(C):
            if rng.random() < _scale(t, 0.5, 1.0):
                cells.add((i, j) if len(list(rows)) == R else (j, i))
    return cells


def islands(rng: random.Random, t: float) -> Set[Cell]:
    """Separate 2x2 islands. Forces the player to bridge gaps."""
    n = int(_scale(t, 2, 5))
    cells = set()
    for _ in range(n):
        r, c = rng.randrange(R - 1), rng.randrange(C - 1)
        for i in range(2):
            for j in range(2):
                if rng.random() < 0.9:
                    cells.add((r + i, c + j))
    return cells


def mosaic(rng: random.Random, t: float) -> Set[Cell]:
    """Random 2x2 tiles. A texture, not a shape — good for mid-chapter variety."""
    n = int(_scale(t, 3, 9))
    cells = set()
    for _ in range(n):
        r, c = rng.randrange(R), rng.randrange(C)
        for i in range(2):
            for j in range(2):
                if 0 <= r + i < R and 0 <= c + j < C:
                    cells.add((r + i, c + j))
    return cells


ARCHETYPES: Dict[str, Callable[[random.Random, float], Set[Cell]]] = {
    "empty": empty,
    "scattered": scattered,
    "clustered": clustered,
    "nearFull": near_full,
    "bandedRows": banded_rows,
    "bandedCols": banded_cols,
    "diagonalScar": diagonal_scar,
    "cornerStacks": corner_stacks,
    "pillars": pillars,
    "checker": checker,
    "frame": frame,
    "ring": ring,
    "quadrants": quadrants,
    "centerMass": center_mass,
    "staircase": staircase,
    "twinTowers": twin_towers,
    "hollowCore": hollow_core,
    "zigzag": zigzag,
    "denseEdge": dense_edge,
    "islands": islands,
    "mosaic": mosaic,
}

ARCHETYPE_NOTES: Dict[str, str] = {
    "empty": "Pure piece-and-objective pressure with no board debris.",
    "scattered": "Loose debris; punishes careless wide pieces.",
    "clustered": "Organic blobs that create concave holes.",
    "nearFull": "Dense board; the challenge is finding air at all.",
    "bandedRows": "Near-complete rows invite deliberate row finishes.",
    "bandedCols": "Column pressure, the mirror of bandedRows.",
    "diagonalScar": "Diagonal mass; the worst fit for axis-aligned pieces.",
    "cornerStacks": "Corner mass; reduced where big pieces can start.",
    "pillars": "Vertical pillars that reward vertical fillers.",
    "checker": "Maximum fragmentation per filled cell.",
    "frame": "Border ring with a hard-to-use interior.",
    "ring": "Inner ring with an inviting but unreachable core.",
    "quadrants": "Symmetrical quadrant blocks, reads as deliberate design.",
    "centerMass": "Central lump that splits the board.",
    "staircase": "Descending stair; rewards shape reading.",
    "twinTowers": "Two towers from the floor.",
    "hollowCore": "Dense shell with one comfortable landing zone.",
    "zigzag": "Serpentine band that punishes straight-line thinking.",
    "denseEdge": "Weight on two edges, one open lane.",
    "islands": "Separated islands that must be bridged.",
    "mosaic": "Random 2x2 texture for mid-chapter variety.",
}


class ArchetypeRejected(RuntimeError):
    pass


def realize(archetype: str, intensity: float, rng: random.Random,
            attempts: int = 60) -> Tuple[Set[Cell], int]:
    """
    Produce a starting board that satisfies every fairness invariant.

    Invariants enforced (see validate.py for the same rules applied to JSON):
      * no complete row or column at level start
      * at least MIN_OPEN free cells
      * the largest free region is at least MIN_LARGEST_REGION cells
        (otherwise the board is technically open but practically dead)

    Returns (cells, attempts_used). Raises ArchetypeRejected if the parameter
    combination cannot satisfy the invariants, which surfaces a bad spec at
    build time rather than shipping an unfair level.
    """
    fn = ARCHETYPES[archetype]
    for attempt in range(attempts):
        cells = _clear_lines(fn(rng, intensity), rng)
        board = grid.board_from_cells(cells)
        if grid.open_count(board) < 14:
            continue
        comps = grid.free_components(board)
        if not comps or comps[0] < 10:
            continue
        return cells, attempt
    raise ArchetypeRejected(
        f"archetype={archetype!r} intensity={intensity} could not satisfy fairness invariants "
        f"in {attempts} attempts"
    )
