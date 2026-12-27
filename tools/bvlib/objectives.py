"""
BLOCKVERSE Phase 3 — Objective catalogue and progress tracking.

Only objective types that are reachable with CLASSIC mechanics are marked
`implemented: true`. Everything Phase 3 wanted but cannot have yet (score
targets that need Phase 1's scoring formula, colour clears, obstacle
destruction, power-up usage) is kept in the catalogue as `reserved`, so the
schema stays forward-compatible but the validator refuses to ship a level that
depends on them.

This is the mechanism that enforces the project owner's instruction: no level
in this campaign assumes a mechanic that does not exist.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Dict, List, Optional, Set, Tuple

from . import grid


@dataclass
class Progress:
    pieces_placed: int = 0
    lines_cleared: int = 0
    rows_cleared: int = 0
    cols_cleared: int = 0
    cur_combo: int = 0
    max_combo: int = 0
    perfect_clears: int = 0
    multi_line_events: List[int] = field(default_factory=list)  # lines per placement, when >0
    zone_cleared: Set[Tuple[int, int]] = field(default_factory=set)
    zone_violations: int = 0
    topped_out: bool = False

    def copy(self) -> "Progress":
        return Progress(
            pieces_placed=self.pieces_placed,
            lines_cleared=self.lines_cleared,
            rows_cleared=self.rows_cleared,
            cols_cleared=self.cols_cleared,
            cur_combo=self.cur_combo,
            max_combo=self.max_combo,
            perfect_clears=self.perfect_clears,
            multi_line_events=list(self.multi_line_events),
            zone_cleared=set(self.zone_cleared),
            zone_violations=self.zone_violations,
            topped_out=self.topped_out,
        )


# ---------------------------------------------------------------------------
# Catalogue
# ---------------------------------------------------------------------------
# `mechanics` lists engine capabilities the objective needs. They must all be
# resolvable in registry/mechanics.json with status "implemented".
OBJECTIVE_CATALOGUE: Dict[str, dict] = {
    "CLEAR_LINES": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={},
        target_range=(3, 30),
        blurb="Clear {target} lines (rows and columns both count).",
    ),
    "CLEAR_ROWS": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={},
        target_range=(2, 18),
        blurb="Clear {target} full rows. Columns do not count.",
    ),
    "CLEAR_COLS": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={},
        target_range=(2, 18),
        blurb="Clear {target} full columns. Rows do not count.",
    ),
    "EXACT_LINES": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={},
        target_range=(3, 16),
        blurb="Clear exactly {target} lines. Over-clearing fails the level.",
    ),
    "PERFECT_CLEAR": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={},
        target_range=(1, 3),
        blurb="Empty the entire board {target} time(s).",
    ),
    "COMBO_DEPTH": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear", "p3.comboTracking"],
        params={},
        target_range=(2, 5),
        blurb="Reach a streak of {target} clears in a row (a clear on every placement).",
    ),
    "MULTI_LINE_SINGLE_MOVE": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={"lines": (2, 3), "times": (1, 4)},
        target_range=(1, 4),
        blurb="Clear {lines}+ lines with a single placement, {times} time(s).",
    ),
    "SURVIVE_PIECES": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear", "core.topOut"],
        params={},
        target_range=(10, 45),
        blurb="Place {target} pieces without topping out.",
    ),
    "ZONE_CLEAR": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={"zones": True},
        target_range=(1, 1),
        blurb="Clear every marked cell in the highlighted zone(s).",
    ),
    "KEEP_ZONE_EMPTY": dict(
        implemented=True,
        mechanics=["core.placement", "core.lineClear"],
        params={"zones": True},
        target_range=(8, 30),
        blurb="Place {target} pieces without ever filling a marked cell.",
    ),
    # ------------------------------------------------------------------
    # RESERVED — blocked on Phase 1 / Phase 2 deliverables. Not shippable.
    # ------------------------------------------------------------------
    "SCORE_TARGET": dict(
        implemented=False,
        blocked_by="Phase 1 scoring formula (line-clear multipliers, combo bonus) is undefined.",
        mechanics=["core.placement", "core.lineClear", "core.scoring"],
        params={},
        target_range=(1000, 50000),
        blurb="Reach {target} points.",
    ),
    "CLEAR_COLOR": dict(
        implemented=False,
        blocked_by="Colour matching is a Phase 2 mechanic; board is monochrome occupancy.",
        mechanics=["core.placement", "phase2.colorMatch"],
        params={"color": True},
        target_range=(1, 20),
        blurb="Clear {target} {color} blocks.",
    ),
    "DESTROY_OBSTACLE": dict(
        implemented=False,
        blocked_by="Obstacle cells are a Phase 2 mechanic and do not exist in the engine.",
        mechanics=["core.placement", "phase2.obstacles"],
        params={"obstacleType": True},
        target_range=(1, 10),
        blurb="Destroy {target} obstacle(s).",
    ),
    "USE_POWERUP": dict(
        implemented=False,
        blocked_by="Power-ups are a Phase 2 mechanic and do not exist in the engine.",
        mechanics=["core.placement", "phase2.powerups"],
        params={},
        target_range=(1, 5),
        blurb="Use the {powerup} power-up.",
    ),
}


def catalogue_payload() -> dict:
    return {
        "schemaVersion": "1.0.0",
        "note": "Objective catalogue for Phase 3. implemented=false entries must not appear in shipped levels.",
        "objectives": {
            name: {
                "implemented": spec["implemented"],
                "blockedBy": spec.get("blocked_by"),
                "requiresMechanics": spec["mechanics"],
                "params": {k: list(v) if isinstance(v, tuple) else v for k, v in spec["params"].items()},
                "blurb": spec["blurb"],
            }
            for name, spec in OBJECTIVE_CATALOGUE.items()
        },
    }


@dataclass(frozen=True)
class Objective:
    type: str
    target: int
    lines: Optional[int] = None
    times: Optional[int] = None
    zones: Tuple[Tuple[Tuple[int, int], ...], ...] = ()

    @property
    def zone_cells(self) -> Set[Tuple[int, int]]:
        return {cell for zone in self.zones for cell in zone}

    def describe(self) -> str:
        spec = OBJECTIVE_CATALOGUE[self.type]
        return spec["blurb"].format(target=self.target, lines=self.lines, times=self.times, color="", powerup="")


def zone_cleared_after(board_before: grid.Board, cleared_rows, cleared_cols) -> Set[Tuple[int, int]]:
    """Cells removed by a clear (whatever was occupied in the cleared lines)."""
    out: Set[Tuple[int, int]] = set()
    for r in cleared_rows:
        for c in range(grid.COLS):
            if board_before[r] >> c & 1:
                out.add((r, c))
    for c in cleared_cols:
        for r in range(grid.ROWS):
            if board_before[r] >> c & 1:
                out.add((r, c))
    return out


def apply_placement(progress: Progress, objective: Objective, board_before: grid.Board,
                    board_after: grid.Board, piece_cells: List[Tuple[int, int]],
                    lines_cleared: int, cleared_rows, cleared_cols) -> Progress:
    """Return a NEW progress with one placement folded in."""
    p = progress.copy()
    p.pieces_placed += 1

    zone = objective.zone_cells
    if zone and objective.type == "KEEP_ZONE_EMPTY":
        if any(cell in zone for cell in piece_cells):
            p.zone_violations += 1

    if lines_cleared:
        p.cur_combo += 1
        p.max_combo = max(p.max_combo, p.cur_combo)
        p.lines_cleared += lines_cleared
        p.rows_cleared += len(cleared_rows)
        p.cols_cleared += len(cleared_cols)
        p.multi_line_events.append(lines_cleared)
        if zone:
            p.zone_cleared |= (zone_cleared_after(board_before, cleared_rows, cleared_cols) & zone)
    else:
        p.cur_combo = 0

    if grid.is_empty(board_after):
        p.perfect_clears += 1
    return p


def is_complete(objective: Objective, p: Progress) -> bool:
    t = objective.type
    if t == "CLEAR_LINES":
        return p.lines_cleared >= objective.target
    if t == "CLEAR_ROWS":
        return p.rows_cleared >= objective.target
    if t == "CLEAR_COLS":
        return p.cols_cleared >= objective.target
    if t == "EXACT_LINES":
        return p.lines_cleared == objective.target
    if t == "PERFECT_CLEAR":
        return p.perfect_clears >= objective.target
    if t == "COMBO_DEPTH":
        return p.max_combo >= objective.target
    if t == "MULTI_LINE_SINGLE_MOVE":
        need = objective.lines or 2
        times = objective.times or 1
        return sum(1 for n in p.multi_line_events if n >= need) >= times
    if t == "SURVIVE_PIECES":
        return p.pieces_placed >= objective.target
    if t == "ZONE_CLEAR":
        return bool(objective.zone_cells) and objective.zone_cells <= p.zone_cleared
    if t == "KEEP_ZONE_EMPTY":
        return p.pieces_placed >= objective.target
    raise KeyError(f"objective type not completable: {t}")


def is_failed(objective: Objective, p: Progress) -> bool:
    if p.topped_out:
        return True
    if objective.type == "KEEP_ZONE_EMPTY" and p.zone_violations > 0:
        return True
    if objective.type == "EXACT_LINES" and p.lines_cleared > objective.target:
        return True
    return False


def progress_fraction(objective: Objective, p: Progress) -> float:
    """0..1, used by the constructive solver and by difficulty modelling."""
    t = objective.type
    if t in ("CLEAR_LINES",):
        v = p.lines_cleared
    elif t == "CLEAR_ROWS":
        v = p.rows_cleared
    elif t == "CLEAR_COLS":
        v = p.cols_cleared
    elif t == "EXACT_LINES":
        v = p.lines_cleared
    elif t == "PERFECT_CLEAR":
        v = p.perfect_clears
    elif t == "COMBO_DEPTH":
        v = p.max_combo
    elif t == "MULTI_LINE_SINGLE_MOVE":
        need = objective.lines or 2
        v = sum(1 for n in p.multi_line_events if n >= need)
        return min(1.0, v / max(1, objective.times or 1))
    elif t == "SURVIVE_PIECES":
        v = p.pieces_placed
    elif t == "ZONE_CLEAR":
        zone = objective.zone_cells
        return len(zone & p.zone_cleared) / len(zone) if zone else 0.0
    elif t == "KEEP_ZONE_EMPTY":
        v = p.pieces_placed
    else:
        return 0.0
    return min(1.0, v / max(1, objective.target))


def build(raw: dict) -> Objective:
    return Objective(
        type=raw["type"],
        target=int(raw["target"]),
        lines=raw.get("lines"),
        times=raw.get("times"),
        zones=tuple(tuple((r, c) for r, c in zone) for zone in (raw.get("zones") or [])),
    )
