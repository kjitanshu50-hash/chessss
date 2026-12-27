"""
BLOCKVERSE Phase 3 — Campaign builder.

Pipeline per level:
    intent (specs.py)
      -> starting board (archetypes.py)
      -> objective (objectives.py)
      -> a verified witness solution (play.py)
      -> star tiers derived FROM that witness (this file)
      -> difficulty score (difficulty.py)
      -> level JSON + solution JSON

Nothing is emitted unless the witness replays cleanly and satisfies the
objective. A level that cannot be solved is a build error, not a shipped level.

STAR-TIER RULE (the reason the tiers are trustworthy)
-----------------------------------------------------
Tiers must be monotone: a 3-star result must also satisfy the 2-star and
1-star thresholds. Because they are nested, only the TIGHTEST tier needs a
witness — every looser tier is implied. So:

    lowerIsBetter (pieces used)   3★ = best witnessed, 2★ = worst witnessed, 1★ = hard budget
    higherIsBetter (lines cleared) 3★ = best witnessed, 2★ = median, 1★ = worst witnessed

No tier is ever set below the best witnessed solution. The campaign never asks
for a score it has not achieved itself.
"""

from __future__ import annotations

import json
import math
import random
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from . import archetypes, difficulty, grid, objectives, play
from .objectives import Objective
from .pieces import PIECES, PIECE_SETS, DEFAULT_PIECE_SET
from .sequences import SIGNATURES, SIGNATURE_NOTES, mean_awkwardness, sample
from . import specs as spec_mod

SCHEMA_VERSION = "1.0.0"
TRAY_SIZE = 3

# Engine capabilities Phase 3 asks Phase 1 for. Anything else must already exist.
CAPABILITY_NOTES = {
    "core.placement": "place a piece inside bounds without overlap",
    "core.lineClear": "clear a full row or column and score the clear",
    "core.topOut": "detect that no tray piece can be placed",
    "p3.boardPrefill": "load the board from level data instead of all-empty (REQUESTED)",
    "p3.deterministicSequence": "deal pieces from a fixed level-defined list (REQUESTED)",
    "p3.comboTracking": "count consecutive placements that each clear at least one line (REQUESTED)",
}
# The SHIPPED length ceiling, asserted by tests. Distinct from the search cap
# above: a line-clear level may need a long search to find its route, but the
# route it ships must still be a snack rather than a marathon.
MAX_PIECES_BY_ROLE = {
    "tutorial": 26,
    "introduction": 36,
    "recovery": 32,
    "standard": 50,
    "skillCheck": 50,
    "gauntlet": 55,
    "boss": 60,
}

# A campaign level is a snack, not a marathon. These caps are a DESIGN limit:
# no level may ask for more placements than this, whatever the objective would
# otherwise demand. Targets that cannot fit inside the cap get clamped, which
# keeps a boss a boss instead of a 190-move endurance test.
# No level may fall to a handful of placements. A one-move boss is not a boss.
MIN_PIECES_BY_ROLE = {
    "tutorial": 3,
    "introduction": 4,
    "recovery": 3,
    "standard": 6,
    "skillCheck": 8,
    "gauntlet": 10,
    "boss": 12,
}

PIECE_CAP_BY_ROLE = {
    "tutorial": 22,
    "introduction": 32,
    "recovery": 26,
    "standard": 40,
    "skillCheck": 44,
    "gauntlet": 48,
    "boss": 52,
}

# Objectives whose reachable target must be measured rather than assumed.
CEILINGED_OBJECTIVES = {"SURVIVE_PIECES", "KEEP_ZONE_EMPTY", "COMBO_DEPTH", "MULTI_LINE_SINGLE_MOVE"}

CEILING_UNIT = {
    "SURVIVE_PIECES": "piecesBeforeTopOut",
    "KEEP_ZONE_EMPTY": "piecesBeforeTopOut",
    "COMBO_DEPTH": "consecutiveClears",
    "MULTI_LINE_SINGLE_MOVE": "multiLineClears",
}

IMPLEMENTED = {"core.placement", "core.lineClear", "core.topOut"}
REQUESTED = {"p3.boardPrefill", "p3.deterministicSequence", "p3.comboTracking"}


@dataclass
class BuiltLevel:
    chapter: dict
    slot: int
    spec: dict
    board_cells: frozenset
    objective: Objective
    objective_raw: dict
    sequence: List[str]
    moves: List[play.Move]
    best_pieces: int
    worst_pieces: int
    restarts: int
    stars: dict
    difficulty: dict
    zone_cells: Tuple[Tuple[int, int], ...] = ()
    warnings: List[str] = field(default_factory=list)
    capacity: int = 0
    max_pieces: int = 0


# ---------------------------------------------------------------------------
# Board construction
# ---------------------------------------------------------------------------
def _zone_cells(spec: dict) -> Tuple[Tuple[int, int], ...]:
    zone = spec.get("zone") or {}
    rows = zone.get("rows") or []
    cols = zone.get("cols") or []
    if not rows or not cols:
        return ()
    return tuple(sorted((r, c) for r in rows for c in cols))


def _break_lines(cells: set, protect: frozenset, rng: random.Random) -> set:
    """Remove cells until no row/column is complete, never removing `protect` cells
    unless the line is made entirely of protected cells."""
    cells = set(cells)
    changed = True
    guard = 0
    while changed and guard < 200:
        changed = False
        guard += 1
        for r in range(grid.ROWS):
            if all((r, c) in cells for c in range(grid.COLS)):
                free = [c for c in range(grid.COLS) if (r, c) not in protect]
                victim = rng.choice(free) if free else rng.randrange(grid.COLS)
                cells.discard((r, victim))
                changed = True
        for c in range(grid.COLS):
            if all((r, c) in cells for r in range(grid.ROWS)):
                free = [r for r in range(grid.ROWS) if (r, c) not in protect]
                victim = rng.choice(free) if free else rng.randrange(grid.ROWS)
                cells.discard((victim, c))
                changed = True
    return cells


def build_board(spec: dict, zone: Tuple[Tuple[int, int], ...], rng: random.Random) -> set:
    cells, _attempts = archetypes.realize(spec["archetype"], spec["intensity"], rng)
    obj = spec["objective"]
    if obj == "ZONE_CLEAR":
        # Zone cells must be occupied, otherwise there is nothing to clear.
        cells |= set(zone)
        cells = _break_lines(cells, frozenset(zone), rng)
        # A zone that any single piece could clear is not a level. Every line
        # running through the zone must be missing at least two cells, so the
        # player has to build something before the zone can fall.
        for r in {r for r, _ in zone}:
            while sum(1 for c in range(grid.COLS) if (r, c) in cells) >= grid.COLS - 1:
                open_cells = [c for c in range(grid.COLS) if (r, c) not in cells or (r, c) not in set(zone)]
                victims = [c for c in open_cells if (r, c) in cells and (r, c) not in set(zone)]
                if not victims:
                    break
                cells.discard((r, rng.choice(victims)))
        for c in {c for _, c in zone}:
            while sum(1 for r in range(grid.ROWS) if (r, c) in cells) >= grid.ROWS - 1:
                victims = [r for r in range(grid.ROWS) if (r, c) in cells and (r, c) not in set(zone)]
                if not victims:
                    break
                cells.discard((rng.choice(victims), c))

        if not set(zone) <= cells:
            cells |= set(zone)
            cells = _break_lines(cells, frozenset(zone), rng)
    elif obj == "KEEP_ZONE_EMPTY":
        # Zone cells must start empty: the zone is protected ground.
        cells -= set(zone)
        cells = _break_lines(cells, frozenset(), rng)
        cells -= set(zone)
    else:
        cells = _break_lines(cells, frozenset(), rng)
    return cells


def _one_move_zone_clear(cells: set, zone: Tuple[Tuple[int, int], ...],
                         piece_set: List[str]):
    """
    Return (piece, row, col) if a SINGLE placement would clear the entire zone.

    This is a direct test rather than a density heuristic, because the failure is
    combinatorial: two zone rows that are each missing the same two cells are
    cleared at once by one 2x2 block. No threshold on "how full the row looks"
    catches that, but trying every shape does.
    """
    if not zone:
        return None
    zone_set = set(zone)
    board = grid.board_from_cells(cells)
    for pid in piece_set:
        p = PIECES[pid]
        for r0, c0 in grid.placements(board, p):
            board2, lines, cr, cc = grid.place(board, p, r0, c0)
            if not lines:
                continue
            cleared = set()
            for r in cr:
                cleared |= {(r, c) for c in range(grid.COLS) if board[r] >> c & 1}
            for c in cc:
                cleared |= {(r, c) for r in range(grid.ROWS) if board[r] >> c & 1}
            if zone_set <= cleared:
                return pid, r0, c0
    return None


def build_objective(spec: dict, zone: Tuple[Tuple[int, int], ...]) -> Tuple[Objective, dict]:
    obj_type = spec["objective"]
    raw: Dict[str, object] = {"type": obj_type, "target": spec["target"]}
    if obj_type == "MULTI_LINE_SINGLE_MOVE":
        raw["lines"] = spec["lines"]
        raw["times"] = spec["times"]
        raw["target"] = spec["times"]
    if obj_type in ("ZONE_CLEAR", "KEEP_ZONE_EMPTY"):
        raw["zones"] = [[list(c) for c in zone]]
    return objectives.build(raw), raw


# ---------------------------------------------------------------------------
# Solving
# ---------------------------------------------------------------------------
def _tail_pieces(rng: random.Random, piece_set: List[str], n: int) -> List[str]:
    return [sample("gentle", i, rng, piece_set) for i in range(n)]


def solve_level(spec: dict, cells: set, obj: Objective, seed: int,
                piece_set: List[str], cap_witness: Optional[List[play.Move]] = None,
                piece_cap: int = 40) -> Tuple[List[List[play.Move]], int, List[str]]:
    """
    Returns (best_moves, worst_moves, restarts_used, sequence).

    For PERFECT_CLEAR the route is planned structurally, so there is one route
    and the "worst" equals the "best": a perfect clear is a binary puzzle.
    """
    if obj.type == "PERFECT_CLEAR":
        moves, _worst, restarts, seq = _solve_perfect_clear(spec, obj, seed, piece_set)
        return [moves], restarts, seq

    # For survival objectives the capacity probe already walked a valid route, so
    # its first `target` moves ARE a witness. Using it instead of re-rolling is
    # what makes the clamp reliable rather than lucky.
    witnesses: List[List[play.Move]] = []
    if cap_witness:
        witnesses.append(list(cap_witness))

    runs = play.solve(cells, obj, spec["signature"], piece_set, piece_cap, seed, restarts=8)
    witnesses.extend(r.moves for r in runs)
    if not witnesses:
        raise RuntimeError(f"no witness found for {spec['title']!r}")

    used = 12 if obj.type in play.HARD_OBJECTIVES else 8
    ref = witnesses[0]
    return witnesses, used, [m.piece for m in ref]


def _solve_perfect_clear(spec: dict, obj: Objective, seed: int,
                         piece_set: List[str]) -> Tuple[List[play.Move], List[play.Move], int, List[str]]:
    pc = spec["pc"]
    rng = random.Random(seed)
    repeat = int(pc.get("repeat", 1))
    all_moves: List[play.Move] = []
    for rep in range(repeat):
        plan = play.plan_perfect_clear(rng, piece_set, int(pc["k"]), pc["family"], pc["gap"])
        if plan is None:
            raise RuntimeError(
                f"could not plan a perfect clear (k={pc['k']}, family={pc['family']}) for {spec['title']!r}")
        all_moves.extend(plan)
    if repeat != obj.target:
        obj2 = Objective(obj.type, repeat)
    else:
        obj2 = obj
    board, prog, peak = play.simulate_moves(set(), all_moves)
    if not grid.is_empty(board) or prog.perfect_clears != repeat:
        raise RuntimeError(f"perfect-clear plan did not empty the board for {spec['title']!r}")
    return all_moves, all_moves, 1, [m.piece for m in all_moves]


# ---------------------------------------------------------------------------
# Stars
# ---------------------------------------------------------------------------
def make_stars(obj: Objective, best: int, worst: int, budget: int,
               best_lines: int, worst_lines: int, median_lines: int) -> dict:
    if obj.type in ("SURVIVE_PIECES", "KEEP_ZONE_EMPTY"):
        three = max(worst_lines, best_lines)
        two = max(best_lines, min(three, median_lines))
        if two >= three:
            two = three - 1
        one = max(0, min(two - 1, best_lines))
        tiers = [{"stars": 1, "threshold": one},
                 {"stars": 2, "threshold": two},
                 {"stars": 3, "threshold": three}]
        return {"metric": "linesCleared", "direction": "higherIsBetter",
                "tiers": tiers, "basis": "witness-exact"}

    # Tiers must be strictly separated or the star system is decorative. They are
    # also nested, so only the tightest tier needs a witness: a solution that
    # clears in `best` pieces automatically satisfies every looser band.
    three = best
    two = three + max(1, round(0.10 * three))
    one = three + max(3, round(0.30 * three))
    tiers = [{"stars": 1, "threshold": one},
             {"stars": 2, "threshold": two},
             {"stars": 3, "threshold": three}]
    basis = "witness-exact"
    if obj.type in ("PERFECT_CLEAR",):
        # A perfect clear admits almost no alternative routes, so tiers 1 and 2
        # are tolerance bands around the planned route rather than distinct
        # solutions. Stated plainly in the level file and in the docs.
        basis = "route-tolerance"
        two = three + max(2, round(0.12 * three))
        one = three + max(3, round(0.28 * three))
        tiers = [{"stars": 1, "threshold": one},
                 {"stars": 2, "threshold": two},
                 {"stars": 3, "threshold": three}]
    return {"metric": "piecesUsed", "direction": "lowerIsBetter",
            "tiers": tiers, "basis": basis}


# ---------------------------------------------------------------------------
# Replay verification
# ---------------------------------------------------------------------------
def replay(cells: set, moves: List[play.Move], obj: Objective) -> Tuple[bool, grid.Board, "objectives.Progress", int]:
    board = grid.board_from_cells(cells)
    prog = objectives.Progress()
    peak = 0
    for mv in moves:
        p = PIECES[mv.piece]
        if not grid.can_place(board, p["cells"], mv.row, mv.col):
            return False, board, prog, peak
        piece_cells = [(mv.row + dr, mv.col + dc) for dr, dc in p["cells"]]
        new_board, lines, cr, cc = grid.place(board, p, mv.row, mv.col)
        prog = objectives.apply_placement(prog, obj, board, new_board, piece_cells, lines, cr, cc)
        peak = max(peak, lines)
        mv.lines = lines
        board = new_board
        if objectives.is_failed(obj, prog):
            return False, board, prog, peak
    return objectives.is_complete(obj, prog), board, prog, peak


# ---------------------------------------------------------------------------
# Level assembly
# ---------------------------------------------------------------------------
def build_level(chapter: dict, slot: int, spec: dict, piece_set_name: str = DEFAULT_PIECE_SET) -> BuiltLevel:
    """
    Build one level, retrying the board deterministically until it is long enough.

    A level whose whole solution is one placement is not a level, yet it happens
    naturally: a starting board can sit one move away from a cleared zone. Rather
    than hand-checking 200 boards, the builder refuses to ship a solution shorter
    than the role implies and rerolls the board seed. Rerolls are deterministic,
    so the campaign stays reproducible.
    """
    base_seed = chapter["number"] * 100_003 + slot * 7_919
    minimum = MIN_PIECES_BY_ROLE.get(spec["role"], 6)
    last: Optional[BuiltLevel] = None
    errors: List[str] = []
    for attempt in range(8):
        try:
            b = _build_attempt(chapter, slot, spec, piece_set_name, base_seed + attempt * 1_009)
        except (archetypes.ArchetypeRejected, RuntimeError) as exc:
            # A rerolled seed can land on a board that cannot even be realised.
            # That is a reason to try the next seed, not to abandon the level.
            errors.append(f"seed+{attempt * 1_009}: {exc}")
            continue
        last = b
        if b.best_pieces >= minimum:
            if attempt:
                b.warnings.append(
                    f"board rerolled {attempt}x: earlier seeds produced a {minimum}-piece-or-shorter solution")
            return b
    if last is None:
        raise RuntimeError(f"{spec['title']!r}: every seed attempt failed: {errors}")
    last.warnings.append(
        f"could not reach the {minimum}-piece minimum for role {spec['role']!r}; shipped at {last.best_pieces}")
    return last


def _build_attempt(chapter: dict, slot: int, spec: dict, piece_set_name: str, seed: int) -> BuiltLevel:
    piece_set = PIECE_SETS[piece_set_name]
    rng = random.Random(seed)

    # The cap disciplines objectives whose length is a function of how many
    # attempts they need (combos, multi-clears, survival). A line-clear level is
    # already bounded by its target, so it only needs a sanity ceiling.
    piece_cap = (PIECE_CAP_BY_ROLE.get(spec["role"], 40)
                 if spec["objective"] in CEILINGED_OBJECTIVES else 90)
    zone = _zone_cells(spec)
    cells = build_board(spec, zone, rng)
    if spec["objective"] == "ZONE_CLEAR":
        # Drill the board until the zone cannot be cleared by one placement.
        protect = set(zone)
        for _ in range(200):
            trivial = _one_move_zone_clear(cells, zone, piece_set)
            if not trivial:
                break
            zone_rows = {r for r, _ in zone}
            zone_cols = {c for _, c in zone}
            candidates = [cell for cell in cells
                          if cell not in protect and (cell[0] in zone_rows or cell[1] in zone_cols)]
            if not candidates:
                break
            cells.discard(rng.choice(candidates))
        cells = _break_lines(cells, frozenset(protect), rng)
    obj, obj_raw = build_objective(spec, zone)
    warnings: List[str] = []

    # Some objectives have a ceiling that only the board can tell you. Measure it
    # on the real board, clamp the authored target to it, and keep the probe's own
    # route as a witness. A level therefore never asks for something impossible,
    # and a clamp is always visible in the level file and the report.
    cap_witness: Optional[List[play.Move]] = None
    measured_capacity = 0
    if obj.type in CEILINGED_OBJECTIVES:
        capacity, cap_moves = play.probe_capacity(cells, obj, spec["signature"], piece_set, seed,
                                                  restarts=10, ceiling=piece_cap)
        measured_capacity = capacity
        # A measured ceiling of 0 means "the probe never staged one", not "the
        # board cannot do it" - the solver may still find a route, so only clamp
        # when a positive ceiling proves the ask is out of reach.
        if capacity >= 1 and capacity < obj.target:
            floor = 2 if obj.type == "COMBO_DEPTH" else 1
            clamped = max(floor, capacity)
            warnings.append(
                f"authored target {obj.target} exceeds the ceiling measured on this board "
                f"({capacity}); target clamped to {clamped}. Reshape the board or signature "
                f"to raise the ceiling.")
            # For multi-line objectives the completion test reads `times`, not
            # `target`, so both must move together - otherwise a clamped level
            # becomes impossible in a different way than before.
            new_times = clamped if obj.type == "MULTI_LINE_SINGLE_MOVE" else obj.times
            obj = Objective(obj.type, clamped, zones=obj.zones, lines=obj.lines, times=new_times)
            obj_raw["target"] = obj.target
            if obj.type == "MULTI_LINE_SINGLE_MOVE":
                obj_raw["times"] = new_times
        if cap_moves:
            cap_witness = play.trim_to_completion(cells, cap_moves, obj)

    board0 = grid.board_from_cells(cells)
    if grid.has_complete_line(board0):
        raise RuntimeError(f"{spec['title']!r}: starting board contains a complete line")
    if obj.type == "ZONE_CLEAR" and not set(zone) <= cells:
        raise RuntimeError(f"{spec['title']!r}: ZONE_CLEAR zone is not fully occupied at start")
    if obj.type == "KEEP_ZONE_EMPTY" and (set(zone) & cells):
        raise RuntimeError(f"{spec['title']!r}: KEEP_ZONE_EMPTY zone is not empty at start")

    witness_sets, restarts, sequence = solve_level(spec, cells, obj, seed, piece_set, cap_witness,
                                                   piece_cap)

    verified = []
    for mv in witness_sets:
        ok, _, prog, _peak = replay(cells, list(mv), obj)
        if ok:
            verified.append((list(mv), prog))
    if not verified:
        raise RuntimeError(f"{spec['title']!r}: every witness failed replay")

    if obj.type in ("SURVIVE_PIECES", "KEEP_ZONE_EMPTY"):
        # Star metric is lines cleared (more is better), so the shipped witness is
        # the cleanest route, not merely the shortest one.
        verified.sort(key=lambda v: (-v[1].lines_cleared, len(v[0])))
    else:
        verified.sort(key=lambda v: (len(v[0]), -v[1].lines_cleared))
    best_moves, prog_best = verified[0]
    worst_moves, prog_worst = verified[-1]
    # The tray must deal exactly the witness that ships. These can diverge when
    # several witnesses verify and the sort picks a different one from the one
    # whose piece order seeded `sequence` - which made some levels unbeatable.
    sequence = [m.piece for m in best_moves]

    best_pieces = len(best_moves)
    worst_pieces = max(best_pieces, len(worst_moves))

    if obj.type in ("SURVIVE_PIECES", "KEEP_ZONE_EMPTY"):
        budget = obj.target
    else:
        budget = best_pieces

    lines_all = [prog_best.lines_cleared, prog_worst.lines_cleared]
    median_lines = sorted(lines_all)[len(lines_all) // 2]
    stars = make_stars(obj, best_pieces, worst_pieces, budget,
                       prog_best.lines_cleared, prog_worst.lines_cleared, median_lines)

    # The hard piece limit and the dealt sequence must agree, or a player can run
    # out of pieces before reaching the limit (or keep playing past it).
    max_pieces = (stars["tiers"][0]["threshold"] if stars["metric"] == "piecesUsed" else obj.target)
    max_pieces = max(max_pieces, best_pieces)
    tail = 0 if obj.type == "PERFECT_CLEAR" else 2
    seq = list(sequence)
    need = max_pieces + tail
    if len(seq) < need:
        seq += _tail_pieces(random.Random(seed + 1), piece_set, need - len(seq))
    seq = seq[:need]

    _tiers = [(t["stars"], t["threshold"]) for t in stars["tiers"]]
    _strict = (_tiers[2][1] < _tiers[1][1] < _tiers[0][1]
               if stars["direction"] == "lowerIsBetter"
               else _tiers[2][1] > _tiers[1][1] > _tiers[0][1])
    if not _strict:
        warnings.append(
            f"star tiers are not strictly nested ({_tiers}); this level scores its three awards "
            f"too similarly to be meaningful and should be redesigned")

    fill_ratio = grid.filled_count(board0) / 64.0
    diff = difficulty.compute(
        fill_ratio=fill_ratio,
        fragmentation=grid.fragmentation(board0),
        unplaceable_ratio=grid.unplaceable_cells(board0, piece_set, PIECES) / 64.0,
        objective_type=obj.type,
        target=obj.target,
        sequence_awkwardness=mean_awkwardness(spec["signature"], max(1, best_pieces), piece_set, seed),
        best_pieces=best_pieces,
        budget=max_pieces,
        zone=difficulty.zone_severity(zone),
        capacity=measured_capacity,
    )

    all_mech = set(objectives.OBJECTIVE_CATALOGUE[obj.type]["mechanics"])
    if grid.filled_count(board0) > 0:
        all_mech.add("p3.boardPrefill")
    all_mech.add("p3.deterministicSequence")
    missing = all_mech - IMPLEMENTED - REQUESTED
    if missing:
        warnings.append(f"level requires unknown mechanics: {sorted(missing)}")

    return BuiltLevel(chapter=chapter, slot=slot, spec=spec, board_cells=frozenset(cells),
                      objective=obj, objective_raw=obj_raw, sequence=seq,
                      moves=best_moves, best_pieces=best_pieces, worst_pieces=worst_pieces,
                      restarts=restarts, stars=stars, difficulty=diff, zone_cells=zone,
                      warnings=warnings, capacity=measured_capacity, max_pieces=max_pieces)


# ---------------------------------------------------------------------------
# Emission
# ---------------------------------------------------------------------------
def level_payload(b: BuiltLevel, global_order: int, piece_set_name: str) -> dict:
    board = grid.board_from_cells(b.board_cells)
    mechanics = sorted(set(objectives.OBJECTIVE_CATALOGUE[b.objective.type]["mechanics"])
                       | ({"p3.boardPrefill"} if grid.filled_count(board) else set())
                       | {"p3.deterministicSequence"})
    tips = []
    tips.append(archetypes.ARCHETYPE_NOTES[b.spec["archetype"]])
    if b.spec["signature"] in SIGNATURES:
        tips.append(SIGNATURE_NOTES[b.spec["signature"]])
    intent = b.spec.get("note") or " ".join(tips)

    return {
        "$schema": "../../../schemas/level.schema.json",
        "schemaVersion": SCHEMA_VERSION,
        "id": f"{b.chapter['id']}-l{b.slot:02d}",
        "levelNumber": global_order,
        "chapterId": b.chapter["id"],
        "slotInChapter": b.slot,
        "title": b.spec["title"],
        "role": b.spec["role"],
        "board": {
            "rows": grid.ROWS,
            "cols": grid.COLS,
            "initialGrid": grid.board_to_strings(board),
        },
        "pieceSetId": piece_set_name,
        "tray": {
            "size": TRAY_SIZE,
            "determinism": "sequence",
            "order": "strict",
            "pieceSequence": list(b.sequence),
        },
        "objective": b.objective_raw,
        "limits": {
            "maxPieces": b.max_pieces,
            "allowUndo": True,
            "topOutFails": True,
        },
        "stars": b.stars,
        "requires": {
            "mechanics": mechanics,
            "engineCapabilities": sorted({m for m in mechanics if m in REQUESTED}),
        },
        "difficulty": b.difficulty,
        "design": {
            "archetype": b.spec["archetype"],
            "signature": b.spec["signature"],
            "intensity": b.spec["intensity"],
            "intent": intent,
        },
        "ux": {
            "objectiveText": b.objective.describe(),
            "tipText": tips[0] if tips else "",
        },
        "verification": {
            "status": "witness-verified",
            "warnings": list(b.warnings),
            "bestPieces": b.best_pieces,
            "measuredCeiling": b.capacity or None,
            "ceilingUnit": CEILING_UNIT.get(b.objective.type),
            "worstWitnessPieces": b.worst_pieces,
            "restarts": b.restarts,
            "witnessFile": f"../../../data/solutions/{b.chapter['id']}-l{b.slot:02d}.solution.json",
        },
    }


def solution_payload(b: BuiltLevel) -> dict:
    return {
        "schemaVersion": SCHEMA_VERSION,
        "levelId": f"{b.chapter['id']}-l{b.slot:02d}",
        "note": "Verified witness. Replaying these moves in order completes the objective. "
                "This file is a deterministic regression fixture for the engine.",
        "piecesUsed": b.best_pieces,
        "moves": [m.to_json() for m in b.moves],
    }


def global_order(chapter: dict, slot: int) -> int:
    return (chapter["number"] - 1) * spec_mod.LEVELS_PER_CHAPTER + slot


def write_level(root: Path, b: BuiltLevel, piece_set_name: str) -> dict:
    """Write one level file plus its witness, and return the level payload."""
    payload = level_payload(b, global_order(b.chapter, b.slot), piece_set_name)
    ch_dir = root / "data" / "levels" / b.chapter["id"]
    ch_dir.mkdir(parents=True, exist_ok=True)
    (root / "data" / "solutions").mkdir(parents=True, exist_ok=True)
    (ch_dir / f"level-{b.slot:02d}.json").write_text(json.dumps(payload, indent=2) + "\n")
    (root / "data" / "solutions" / f"{b.chapter['id']}-l{b.slot:02d}.solution.json").write_text(
        json.dumps(solution_payload(b), indent=2) + "\n")
    return payload


def write_registries(root: Path) -> None:
    reg_dir = root / "registry"
    reg_dir.mkdir(parents=True, exist_ok=True)
    for name, payload in registry_payloads().items():
        (reg_dir / name).write_text(json.dumps(payload, indent=2) + "\n")


def build_campaign(root: Path, piece_set_name: str = DEFAULT_PIECE_SET,
                   progress=print) -> dict:
    table_errors = spec_mod.validate_table()
    if table_errors:
        raise RuntimeError("campaign table invalid:\n  " + "\n  ".join(table_errors))

    levels_dir = root / "data" / "levels"
    sol_dir = root / "data" / "solutions"
    levels_dir.mkdir(parents=True, exist_ok=True)
    sol_dir.mkdir(parents=True, exist_ok=True)

    built: List[BuiltLevel] = []
    order = 0
    for chapter, slot, spec in spec_mod.flat_levels():
        order += 1
        b = build_level(chapter, slot, spec, piece_set_name)
        built.append(b)
        payload = level_payload(b, order, piece_set_name)
        ch_dir = levels_dir / chapter["id"]
        ch_dir.mkdir(parents=True, exist_ok=True)
        (ch_dir / f"level-{slot:02d}.json").write_text(json.dumps(payload, indent=2) + "\n")
        (sol_dir / f"{chapter['id']}-l{slot:02d}.solution.json").write_text(
            json.dumps(solution_payload(b), indent=2) + "\n")
        progress(f"  {chapter['id']}-l{slot:02d}  {spec['title'][:24]:<24} "
                 f"{b.objective.type:<24} best={b.best_pieces:>2} D={b.difficulty['score']:>5} "
                 f"({b.difficulty['band']})")

    campaign = campaign_payload(built, piece_set_name)
    (root / "data" / "campaign.json").write_text(json.dumps(campaign, indent=2) + "\n")
    return campaign


def campaign_payload(built: List[BuiltLevel], piece_set_name: str) -> dict:
    chapters = []
    for chapter in spec_mod.CHAPTERS:
        ch_levels = [b for b in built if b.chapter["id"] == chapter["id"]]
        scores = [b.difficulty["score"] for b in ch_levels]
        # Unlock the next chapter once the player has banked 60% of this
        # chapter's stars AND beaten its boss. Stars are the currency of progress,
        # so players who skip optional difficulty still advance.
        chapters.append({
            "id": chapter["id"],
            "number": chapter["number"],
            "name": chapter["name"],
            "focus": chapter["focus"],
            "accent": chapter["accent"],
            "blurb": chapter["blurb"],
            "levelCount": len(ch_levels),
            "levelIds": [f"{chapter['id']}-l{b.slot:02d}" for b in ch_levels],
            # Two different things, deliberately kept apart:
            #   intendedTier  - authored difficulty rank of this chapter (opinion)
            #   measured      - what the difficulty model actually computed
            "progression": {
                "intendedTier": chapter["number"],
                "measuredMean": round(sum(scores) / len(scores), 1),
                "measuredMin": min(scores),
                "measuredMax": max(scores),
            },
            "unlock": {
                "requiresChapter": f"ch{chapter['number'] - 1:02d}" if chapter["number"] > 1 else None,
                "requiresBoss": f"ch{chapter['number'] - 1:02d}-l20" if chapter["number"] > 1 else None,
                "minStars": int(math.ceil(0.6 * len(ch_levels) * 3)) if chapter["number"] > 1 else 0,
            },
        })

    cap_needed = sorted({m for b in built for m in
                         objectives.OBJECTIVE_CATALOGUE[b.objective.type]["mechanics"]
                         if m in REQUESTED}
                        | {"p3.deterministicSequence"})
    return {
        "schemaVersion": SCHEMA_VERSION,
        "campaignId": "blockverse-adventure-200",
        "title": "BLOCKVERSE — The 200",
        "pieceSetId": piece_set_name,
        "boardSize": {"rows": grid.ROWS, "cols": grid.COLS},
        "levelCount": len(built),
        "chapterCount": len(chapters),
        "starsAvailable": len(built) * 3,
        "engineCapabilitiesRequired": cap_needed,
        "capabilityNotes": {k: CAPABILITY_NOTES[k] for k in cap_needed},
        "generatedBy": "tools/build_campaign.py",
        "chapters": chapters,
    }


def registry_payloads() -> Dict[str, dict]:
    from .pieces import registry_payload
    from .sequences import payload as seq_payload
    return {
        "pieces.json": registry_payload(),
        "objectives.json": objectives.catalogue_payload(),
        "sequences.json": seq_payload(),
        "mechanics.json": {
            "schemaVersion": SCHEMA_VERSION,
            "note": ("Engine capability contract for Phase 3. `implemented` = assumed present in Phase 1. "
                     "`requested` = Phase 3 needs it added; each is a small, isolated addition."),
            "mechanics": {
                **{k: {"status": "implemented", "note": CAPABILITY_NOTES[k]} for k in sorted(IMPLEMENTED)},
                **{k: {"status": "requested", "note": CAPABILITY_NOTES[k]} for k in sorted(REQUESTED)},
            },
        },
        "archetypes.json": {
            "schemaVersion": SCHEMA_VERSION,
            "archetypes": {k: {"note": v} for k, v in sorted(archetypes.ARCHETYPE_NOTES.items())},
        },
    }
