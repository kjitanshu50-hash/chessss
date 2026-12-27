"""
BLOCKVERSE Phase 3 — Computable difficulty model.

WHY A FORMULA
-------------
"Levels 1-20 get harder" is an opinion. A block puzzle's real difficulty comes
from eight measurable things, so the campaign publishes a score built from them
and checks the resulting curve chapter by chapter:

  1. fill       how much of the board is already occupied
  2. fragment   how shattered the free space is (empty but unplayable)
  3. unplace    free cells no shape in the level can even touch
  4. demand     the objective's target relative to what that objective asks at
                its hardest (authored intensity, not a guess)
  5. sequence   mean awkwardness of the actual shape stream this level deals
  6. tight      best known solution / hard budget: how little room for error
  7. precision  objectives that punish overshoot or demand exact shapes
  8. length     how long the player must hold a plan together

(zone_severity is computed and reported separately; it enters the score through
`demand` for the two zone objectives rather than carrying a weight of its own.)

Two things the score deliberately does NOT include: time limits (none exist) and
aesthetic appeal (that is art, not difficulty).

The weights are calibration, not truth. `tools/report.py` prints the measured
curve, and the campaign is re-tuned by moving weights and re-running, not by
hand-editing scores.
"""

from __future__ import annotations

from typing import Dict

# Weight per component. Sums to 1.0 so the score lands in 0..100.
WEIGHTS: Dict[str, float] = {
    "fill": 0.13,
    "fragment": 0.09,
    "unplace": 0.08,
    "demand": 0.21,
    "sequence": 0.18,
    "tight": 0.15,
    "precision": 0.12,
    "length": 0.04,
}

# Target values that count as "maximum demand" for each objective type.
DEMAND_CAP: Dict[str, float] = {
    "CLEAR_LINES": 30,
    "CLEAR_ROWS": 18,
    "CLEAR_COLS": 18,
    "EXACT_LINES": 16,
    "PERFECT_CLEAR": 3,
    "COMBO_DEPTH": 5,
    "MULTI_LINE_SINGLE_MOVE": 4,
    "SURVIVE_PIECES": 45,
    "ZONE_CLEAR": 1,
    "KEEP_ZONE_EMPTY": 30,
}

# Objectives that punish a nearly-correct answer, or demand a rare move.
PRECISION: Dict[str, float] = {
    "EXACT_LINES": 0.85,
    "PERFECT_CLEAR": 1.00,
    "MULTI_LINE_SINGLE_MOVE": 0.70,
    "ZONE_CLEAR": 0.62,
    "COMBO_DEPTH": 0.58,
    "KEEP_ZONE_EMPTY": 0.55,
    "SURVIVE_PIECES": 0.30,
    "CLEAR_ROWS": 0.20,
    "CLEAR_COLS": 0.20,
    "CLEAR_LINES": 0.12,
}

BANDS = [
    (20, "trivial"),
    (32, "easy"),
    (45, "moderate"),
    (58, "hard"),
    (70, "expert"),
    (101, "brutal"),
]


def band(score: float) -> str:
    for limit, name in BANDS:
        if score < limit:
            return name
    return "brutal"


def zone_severity(zone_cells) -> float:
    """
    How much a marked zone costs the player.

    A zone cell sits in one row and one column, and neither of those lines can
    ever clear while it must stay empty (KEEP) or must be emptied by a line that
    runs through it (ZONE). So severity grows with the number of poisoned lines
    AND with how central the zone is: a corner zone is cheap because the player
    was never going to build there anyway, a central zone cuts the board in half.
    """
    if not zone_cells:
        return 0.0
    rows = {r for r, _ in zone_cells}
    cols = {c for _, c in zone_cells}
    poisoned = (len(rows) + len(cols)) / 8.0
    centrality = sum(1.0 - max(abs(r - 3.5), abs(c - 3.5)) / 3.5 for r, c in zone_cells) / len(zone_cells)
    return min(1.0, 0.55 * poisoned + 0.45 * centrality)


def compute(*, fill_ratio: float, fragmentation: float, unplaceable_ratio: float,
            objective_type: str, target: int, sequence_awkwardness: float,
            best_pieces: int, budget: int, zone: float = 0.0,
            capacity: int = 0) -> Dict[str, object]:
    """Return the score plus its components, so a designer can see WHY a level
    landed where it did instead of trusting one number."""
    # Tightness means "how little room for error". For a line-clear that is the
    # best solution against the hard budget. For a ceilinged objective the best
    # solution IS the target, so the honest measure is how close the ask sits to
    # the most that board was shown to deliver.
    if capacity:
        tight = min(1.0, target / capacity)
    else:
        tight = min(1.0, best_pieces / max(1, budget))

    demand = min(1.0, target / DEMAND_CAP.get(objective_type, 30))
    if objective_type == "ZONE_CLEAR":
        # The target is always "empty the zone", so a flat target/1 ratio would
        # score every zone level identically. The real demand is the zone itself.
        demand = zone
    elif objective_type == "KEEP_ZONE_EMPTY":
        demand = 0.5 * demand + 0.5 * zone
    seq = min(1.0, sequence_awkwardness / 0.85)
    length = min(1.0, best_pieces / 45.0)

    parts = {
        "fill": min(1.0, fill_ratio),
        "fragment": min(1.0, fragmentation),
        "unplace": min(1.0, unplaceable_ratio * 2.5),
        "demand": demand,
        "sequence": seq,
        "tight": tight,
        "precision": PRECISION.get(objective_type, 0.5),
        "zone": min(1.0, zone),
        "length": length,
    }
    score = 100.0 * sum(WEIGHTS[k] * parts[k] for k in WEIGHTS)
    return {
        "score": round(score, 1),
        "band": band(score),
        "components": {k: round(v, 3) for k, v in parts.items()},
    }
