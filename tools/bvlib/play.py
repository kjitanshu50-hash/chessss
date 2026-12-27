"""
BLOCKVERSE Phase 3 — Constructive solver (witness builder).

THE IDEA
--------
Rather than authoring 200 boards and hoping they are solvable, the generator
plays each level. It records the moves it made. That recording is a WITNESS:
a concrete, replayable proof that the level can be completed in that many pieces.

Consequences, all of which matter for a premium campaign:

  * No level ships unless a full solution exists and was replayed successfully.
  * Star thresholds are derived from real witnesses, so no player is chasing a
    3-star target that is mathematically impossible.
  * Every level ships with a replayable solution file, which doubles as a
    deterministic regression test for Phase 1's engine.

HONESTY ABOUT THE LIMITS
------------------------
A witness proves "this level is beatable in N pieces". It does not prove N is
optimal. So 3-star uses the best witnessed run (achievable), never a number
invented below the best known solution. Search status is reported as
WITNESSED (a solution exists) or FAILED (no witness found in the restart
budget) — never "unsolvable", because this solver cannot prove that.

Piece draws during construction are rejection-sampled to shapes that currently
fit, with a bounded number of retries. That is deliberate: the sequence is
being AUTHORED here, and shipping a sequence that top-outs on its own is a
level-design bug. The frozen sequence is what the player receives.
"""

from __future__ import annotations

import random
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Sequence, Set, Tuple

from . import grid, objectives
from .objectives import Objective, Progress
from .pieces import PIECES
from .sequences import sample

Cell = Tuple[int, int]


@dataclass
class Move:
    piece: str
    row: int
    col: int
    lines: Optional[int] = None  # None = not yet known (plans); int = verified by replay
    board_after: Optional[grid.Board] = None

    def to_json(self) -> dict:
        return {"piece": self.piece, "row": self.row, "col": self.col, "linesCleared": self.lines or 0}


@dataclass
class RunResult:
    completed: bool
    moves: List[Move] = field(default_factory=list)
    progress: Optional[Progress] = None
    reason: str = ""
    topped_out: bool = False

    @property
    def pieces_used(self) -> int:
        return len(self.moves)

    @property
    def lines_cleared(self) -> int:
        return self.progress.lines_cleared if self.progress else 0


# ---------------------------------------------------------------------------
# Candidate scoring
# ---------------------------------------------------------------------------
def _health(board: grid.Board) -> Tuple[float, float]:
    """(air, largest-region) normalised 0..1. Cheap stand-in for playability."""
    comps = grid.free_components(board)
    if not comps:
        return 0.0, 0.0
    open_cells = grid.open_count(board)
    return open_cells / 64.0, comps[0] / 64.0


def _score_candidate(board_before: grid.Board, board_after: grid.Board, lines: int,
                     cleared_rows: List[int], cleared_cols: List[int],
                     prog_before: Progress, prog_after: Progress,
                     obj: Objective, zone: Set[Cell], piece_cells: Sequence[Cell],
                     rng: random.Random, temperature: float,
                     blocked: Set[Cell] = frozenset()) -> float:
    gain = objectives.progress_fraction(obj, prog_after) - objectives.progress_fraction(obj, prog_before)
    air, biggest = _health(board_after)
    score = 0.0

    score += 14.0 * gain

    if obj.type == "EXACT_LINES" and prog_after.lines_cleared > obj.target:
        return -1e9  # over-clearing is a hard fail, never choose it

    if obj.type == "KEEP_ZONE_EMPTY" and any(c in zone for c in piece_cells):
        return -1e9

    threats = grid.line_threats(board_after)

    if obj.type == "COMBO_DEPTH":
        # A streak is spent priming: build several one-away lines, then fire them
        # one placement at a time. So freshness matters more than the clear itself.
        score += 1.9 * threats["one_away"] + 0.7 * threats["two_away"]
        if lines > 0:
            score += 4.5 + 2.2 * prog_after.cur_combo
        if prog_before.cur_combo > 0:
            # Mid-streak, the pipeline is the whole game: every remaining step
            # needs a freshly primed line waiting for it.
            score += 2.8 * threats["one_away"]
    elif obj.type == "MULTI_LINE_SINGLE_MOVE":
        # A triple is set up by stacking rows whose single gap sits in the same
        # column, then dropping one bar through them. Reward partial staging
        # aggressively and punish the single clear that would demolish it.
        score += 4.2 * threats["aligned"] + 1.3 * threats["aligned_pairs"] \
                 + 0.9 * threats["one_away"] + 0.35 * threats["two_away"]
        if lines == 1:
            score -= 6.0
    elif obj.type in ("SURVIVE_PIECES", "KEEP_ZONE_EMPTY"):
        # Under a survival objective there is no target to chase, so the score
        # has to represent the actual strategy: clearing is the only way to keep
        # breathing. This is weighted above raw air because a clear buys more
        # future space than any single placement can.
        score += 5.0 * lines
    elif obj.type == "EXACT_LINES":
        # Threats are a liability here: a one-away line is a line you might be
        # forced to complete after you already hit the target.
        score -= 1.1 * threats["one_away"] + 0.4 * threats["two_away"]
    else:
        score += 0.45 * threats["one_away"] + 0.15 * threats["two_away"]

    if obj.type == "KEEP_ZONE_EMPTY" and blocked:
        # A zone cell sits inside rows and columns that can never clear, because
        # clearing them would require filling the protected cell. So those whole
        # lines are dead capacity and must be kept as empty as possible.
        score -= 3.2 * len([c for c in piece_cells if c in blocked])

    score += 6.0 * air + 9.0 * biggest
    score -= 2.0 * grid.fragmentation(board_after)
    score -= 1.1 * grid.compactness(board_after)
    score += 0.7 * lines
    score += rng.uniform(0.0, 1.0) * temperature * 6.0
    return score


def _placements_ok(board: grid.Board, piece: dict) -> List[Tuple[int, int]]:
    return grid.placements(board, piece)


def _choose_piece(signature: str, step: int, rng: random.Random,
                  piece_set: List[str], board: grid.Board, retries: int = 5) -> Tuple[str, List[Tuple[int, int]]]:
    """
    Draw from the signature's distribution, rejection-sampled to shapes that fit.

    Returns (piece_id, legal anchors). A piece that fits nowhere is retried; if
    the retry budget is exhausted the smallest fitting shape in the set is used,
    and if nothing fits at all the caller records a top-out.
    """
    for _ in range(retries):
        pid = sample(signature, step, rng, piece_set)
        anchors = _placements_ok(board, PIECES[pid])
        if anchors:
            return pid, anchors
    fitting = [(len(_placements_ok(board, PIECES[pid])), pid) for pid in piece_set]
    fitting = [(n, pid) for n, pid in fitting if n > 0]
    if not fitting:
        return "", []
    fitting.sort(key=lambda x: (PIECES[x[1]]["awkwardness"], -x[0]))
    pid = fitting[0][1]
    return pid, _placements_ok(board, PIECES[pid])


def _play_once(cells: Set[Cell], obj: Objective, signature: str, piece_set: List[str],
               piece_budget: int, seed: int, temperature: float,
               max_candidates: int = 40) -> RunResult:
    rng = random.Random(seed)
    board = grid.board_from_cells(cells)
    prog = Progress()
    moves: List[Move] = []
    zone = obj.zone_cells
    # Rows and columns that contain a protected cell can never clear; the whole
    # line is dead capacity.
    blocked: Set[Cell] = set()
    if obj.type == "KEEP_ZONE_EMPTY" and zone:
        zr = {r for r, _ in zone}
        zc = {c for _, c in zone}
        blocked = {(r, c) for r in zr for c in range(grid.COLS)} | \
                  {(r, c) for c in zc for r in range(grid.ROWS)}
        blocked -= zone

    if objectives.is_complete(obj, prog):
        return RunResult(True, [], prog, "complete at start")

    for step in range(piece_budget):
        pid, anchors = _choose_piece(signature, step, rng, piece_set, board)
        if not pid:
            prog.topped_out = True
            return RunResult(False, moves, prog, "top-out: no shape fits", True)

        candidates = anchors
        if len(candidates) > max_candidates:
            candidates = rng.sample(candidates, max_candidates)

        best = None
        best_score = -1e18
        scored = []
        for (r0, c0) in candidates:
            piece_cells = [(r0 + dr, c0 + dc) for dr, dc in PIECES[pid]["cells"]]
            board2, lines, cr, cc = grid.place(board, PIECES[pid], r0, c0)
            prog2 = objectives.apply_placement(prog, obj, board, board2, piece_cells, lines, cr, cc)
            sc = _score_candidate(board, board2, lines, cr, cc, prog, prog2, obj, zone,
                                 piece_cells, rng, temperature, blocked)
            scored.append((sc, r0, c0))
            if sc > best_score:
                best_score, best = sc, (r0, c0)

        # Viable candidates only. A veto (-1e9) marks a placement that would
        # break a hard rule (touching a protected zone, over-clearing an exact
        # target), so it must be removed from the pool entirely — not merely
        # ranked last. Ranking it last and then sampling from the tail was a real
        # bug: it produced witnesses that violated their own objective.
        viable = [x for x in scored if x[0] > -1e8]
        if not viable:
            return RunResult(False, moves, prog, "no viable placement", False)

        # Among the top few, let temperature decide — high temperature explores,
        # which is how we find a deliberately WORSE witness for the 2-star tier.
        viable.sort(key=lambda x: -x[0])
        top = viable[: max(1, 1 + int(temperature * 4))]
        if len(top) > 1 and temperature > 0:
            choice = top[rng.randrange(len(top))]
            r0, c0 = choice[1], choice[2]
        else:
            r0, c0 = top[0][1], top[0][2]

        piece_cells = [(r0 + dr, c0 + dc) for dr, dc in PIECES[pid]["cells"]]
        board2, lines, cr, cc = grid.place(board, PIECES[pid], r0, c0)
        prog = objectives.apply_placement(prog, obj, board, board2, piece_cells, lines, cr, cc)

        # Post-decision safety: never walk the board into a one-shape-left corner.
        nxt = grid.legal_piece_count(board2, piece_set, PIECES)
        if nxt == 0:
            prog.topped_out = True
            moves.append(Move(pid, r0, c0, lines, board2))
            return RunResult(False, moves, prog, "top-out after placement", True)

        moves.append(Move(pid, r0, c0, lines, board2))
        board = board2

        if objectives.is_failed(obj, prog):
            return RunResult(False, moves, prog, "objective failed", prog.topped_out)
        if objectives.is_complete(obj, prog):
            return RunResult(True, moves, prog, "complete")

    return RunResult(False, moves, prog, "piece budget exhausted", False)


# Objectives whose solution is a timing or geometry puzzle need more exploration
# than a straight line-clear does.
HARD_OBJECTIVES = {"COMBO_DEPTH", "MULTI_LINE_SINGLE_MOVE", "KEEP_ZONE_EMPTY", "SURVIVE_PIECES"}


def solve(cells: Set[Cell], obj: Objective, signature: str, piece_set: List[str],
          piece_budget: int, seed: int, restarts: int = 6) -> List[RunResult]:
    """
    Run one greedy pass plus `restarts-1` noisy passes.

    Greedy (temperature 0) gives the best witness; noisy passes give the worst,
    which becomes the 2-star threshold. Returns only completed runs.
    """
    runs: List[RunResult] = []
    if obj.type == "COMBO_DEPTH":
        # A streak is a timing puzzle with a narrow window; it needs far more
        # restarts than a line-clear objective to find a route that fires.
        restarts = max(restarts, 24)
    elif obj.type in HARD_OBJECTIVES:
        restarts = max(restarts, 12)
    temperatures = [0.0] + [0.22 + 0.30 * i for i in range(max(0, restarts - 1))]
    for i, temp in enumerate(temperatures):
        res = _play_once(cells, obj, signature, piece_set, piece_budget,
                         seed * 7919 + i * 104729, temp)
        if res.completed:
            runs.append(res)
        elif res.topped_out or res.reason.startswith("objective failed"):
            # A failure under noise is informative but not a witness; keep going.
            continue
    return runs


def probe_capacity(cells: Set[Cell], obj: Objective, signature: str, piece_set: List[str],
                   seed: int, restarts: int = 10, ceiling: int = 200):
    """
    Measure what this BOARD can actually deliver for a ceilinged objective.

    Some objectives have an empirical ceiling that geometry sets and no formula
    predicts: how many pieces a zoned board absorbs, how deep a combo can run, how
    often a triple clear can be staged. The builder measures that ceiling on the
    real board (same seed, same starting cells) and refuses to ask for more.

    Returns (achieved_value, best_move_list) where achieved_value means:
        SURVIVE_PIECES / KEEP_ZONE_EMPTY  -> pieces placed before top-out
        COMBO_DEPTH                       -> deepest streak reached
        MULTI_LINE_SINGLE_MOVE            -> most qualifying multi-line clears staged
    """
    # Both the target and the `times` count are pushed out of reach so the probe
    # measures the true ceiling instead of stopping at the authored ask.
    probe_obj = Objective(obj.type, 10 ** 6, zones=obj.zones,
                          lines=obj.lines,
                          times=10 ** 6 if obj.type == "MULTI_LINE_SINGLE_MOVE" else obj.times)
    need = obj.lines or 2
    best_val, best_moves = 0, []
    for i in range(restarts):
        temp = 0.0 if i == 0 else 0.3 + 0.2 * (i % 5)
        res = _play_once(cells, probe_obj, signature, piece_set, ceiling,
                         seed * 7919 + i * 104729, temp)
        if obj.type == "COMBO_DEPTH":
            val = res.progress.max_combo
        elif obj.type == "MULTI_LINE_SINGLE_MOVE":
            val = sum(1 for n in res.progress.multi_line_events if n >= need)
        else:
            val = res.pieces_used
        if val > best_val:
            best_val, best_moves = val, res.moves
    return best_val, best_moves


def trim_to_completion(cells: Set[Cell], moves: List[Move], obj: Objective) -> Optional[List[Move]]:
    """
    Cut a move list at the exact placement that satisfies the objective.

    A probe run keeps playing after the objective is met (it was told to reach an
    impossible target). Trimming turns it into a legal witness at the real target,
    which is why a clamped level is still backed by a replayed solution.
    """
    board = grid.board_from_cells(cells)
    prog = Progress()
    out: List[Move] = []
    for mv in moves:
        p = PIECES[mv.piece]
        if not grid.can_place(board, p["cells"], mv.row, mv.col):
            return None
        piece_cells = [(mv.row + dr, mv.col + dc) for dr, dc in p["cells"]]
        board2, lines, cr, cc = grid.place(board, p, mv.row, mv.col)
        prog = objectives.apply_placement(prog, obj, board, board2, piece_cells, lines, cr, cc)
        out.append(mv)
        if objectives.is_failed(obj, prog):
            return None
        if objectives.is_complete(obj, prog):
            return out
        board = board2
    return None


# ---------------------------------------------------------------------------
# Perfect-clear planner
# ---------------------------------------------------------------------------
def plan_perfect_clear(rng: random.Random, piece_set: List[str], k: int,
                       family: str = "column", gap_side: str = "near") -> Optional[List[Move]]:
    """
    Build a guaranteed perfect clear.

    column family: fill `k` full-width rows except one column, then drop a
                   vertical 1xK bar into that column. The bar completes those k
                   rows and the whole board empties at once.
    row family:    fill `k` full-height columns except one row, then lay a
                   horizontal Kx1-style bar along that row.

    Both reduce the board to empty in a single final placement, which is the
    only way a perfect clear can happen in a game where lines clear immediately.
    """
    if family == "column":
        if f"RECT_{k}x1" not in PIECES or f"RECT_{k}x1" not in piece_set:
            return None
        gap_col = 0 if gap_side == "near" else grid.COLS - 1
        region = [(r, c) for r in range(grid.ROWS - k, grid.ROWS)
                  for c in range(grid.COLS) if c != gap_col]
        finisher = (f"RECT_{k}x1", (grid.ROWS - k, gap_col))
    else:
        if f"RECT_1x{k}" not in PIECES or f"RECT_1x{k}" not in piece_set:
            return None
        gap_row = 0 if gap_side == "near" else grid.ROWS - 1
        region = [(r, c) for r in range(grid.ROWS) if r != gap_row
                  for c in range(k)]
        finisher = (f"RECT_1x{k}", (gap_row, 0))

    tiles = _exact_tile(region, piece_set, rng, node_cap=60000)
    if tiles is None:
        return None
    moves = [Move(pid, r0, c0) for pid, (r0, c0) in tiles]
    moves.append(Move(finisher[0], finisher[1][0], finisher[1][1]))
    return moves


def _exact_tile(region: List[Cell], piece_set: List[str], rng: random.Random,
                node_cap: int = 50000) -> Optional[List[Tuple[str, Tuple[int, int]]]]:
    """Exact cover of `region` with pieces from `piece_set`, randomised DFS."""
    region_set = set(region)
    usable = [pid for pid in piece_set if PIECES[pid]["size"] <= len(region)]
    usable = [pid for pid in usable if _can_fit_anywhere(pid, region_set)]
    order = list(usable)
    nodes = 0
    seen = set()

    def rec(remaining: Set[Cell], acc: List[Tuple[str, Tuple[int, int]]]):
        nonlocal nodes
        nodes += 1
        if nodes > node_cap:
            return None
        if not remaining:
            return acc
        key = frozenset(remaining)
        if key in seen:
            return None
        seen.add(key)
        target = min(remaining)
        rng.shuffle(order)
        for pid in order:
            p = PIECES[pid]
            for r0 in range(target[0] - p["height"] + 1, target[0] + 1):
                for c0 in range(target[1] - p["width"] + 1, target[1] + 1):
                    cells = [(r0 + dr, c0 + dc) for dr, dc in p["cells"]]
                    if target not in cells:
                        continue
                    if not all(cell in remaining for cell in cells):
                        continue
                    nxt = remaining - set(cells)
                    out = rec(nxt, acc + [(pid, (r0, c0))])
                    if out is not None:
                        return out
        return None

    return rec(set(region), [])


def _can_fit_anywhere(pid: str, region: Set[Cell]) -> bool:
    p = PIECES[pid]
    rows = sorted({r for r, _ in region})
    cols = sorted({c for _, c in region})
    for r0 in range(min(rows), max(rows) + 1):
        for c0 in range(min(cols), max(cols) + 1):
            if all((r0 + dr, c0 + dc) in region for dr, dc in p["cells"]):
                return True
    return False


def simulate_moves(cells: Set[Cell], moves: List[Move]) -> Tuple[grid.Board, Progress, int]:
    """
    Replay a move list on the board, returning (final board, progress, peak lines
    in one placement). Used to prove a witness actually works before it ships.
    """
    board = grid.board_from_cells(cells)
    prog = Progress()
    peak = 0
    for mv in moves:
        p = PIECES[mv.piece]
        if not grid.can_place(board, p["cells"], mv.row, mv.col):
            raise ValueError(f"witness places {mv.piece} at ({mv.row},{mv.col}) illegally")
        board, lines, cr, cc = grid.place(board, p, mv.row, mv.col)
        piece_cells = [(mv.row + dr, mv.col + dc) for dr, dc in p["cells"]]
        prog = objectives.apply_placement(prog, Objective("CLEAR_LINES", 10 ** 6), board, board, piece_cells, lines, cr, cc)
        peak = max(peak, lines)
        if mv.lines is not None and mv.lines != lines:
            raise ValueError(f"witness claims {mv.lines} lines at move but replay cleared {lines}")
    return board, prog, peak
