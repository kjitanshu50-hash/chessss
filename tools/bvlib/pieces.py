"""
BLOCKVERSE Phase 3 — Piece registry (PROPOSED / STRAW MAN).

IMPORTANT
---------
No Phase 1 code exists in this repository yet, so this library is a *proposal*
for Phase 1 to ratify or replace. Nothing in Phase 3 hard-codes shapes: levels
reference piece IDs, and every ID lives in `registry/pieces.json`, which is
generated from this file. If Phase 1 ships a different library, regenerate with
`--piece-set <name>` (see PIECE_SETS) or drop in a replacement registry and
re-verify. No level JSON references a raw coordinate list.

Orientation policy
------------------
Rotations are DISABLED (`rotationsAllowed: false`). Vertical and horizontal
variants of the same rectangle are distinct pieces, exactly as in the
1010!/Block-Puzzle genre. A player never rotates a piece; the level author
controls difficulty through which shapes arrive and when.

Colour policy
-------------
The board is monochrome occupancy. Line clear is colour-independent, so colour
is cosmetic and belongs in the art layer, not in level data. That keeps Phase 3
data valid even if Phase 2 later re-colours the palette.
"""

from __future__ import annotations

from typing import Dict, List, Tuple

Cell = Tuple[int, int]  # (row, col)


def _norm(cells) -> Tuple[Cell, ...]:
    """Normalise a cell list so the piece's bounding box starts at (0, 0)."""
    rows = [r for r, _ in cells]
    cols = [c for _, c in cells]
    r0, c0 = min(rows), min(cols)
    return tuple(sorted((r - r0, c - c0) for r, c in cells))


def _rect(h: int, w: int) -> Tuple[Cell, ...]:
    return tuple((r, c) for r in range(h) for c in range(w))


# ---------------------------------------------------------------------------
# Awkwardness: how hostile a shape is to a partially-filled 8x8 board.
# 0.0 = forgiving filler, 1.0 = shape that routinely forces a top-out.
# Hand-assigned, then sanity-checked by tools/report.py against real play.
# ---------------------------------------------------------------------------
_PIECE_SPECS: List[dict] = [
    # --- rectangles -------------------------------------------------------
    dict(id="RECT_1x1", cells=_rect(1, 1), family="rect", awkwardness=0.00),
    dict(id="RECT_1x2", cells=_rect(1, 2), family="rect", awkwardness=0.10),
    dict(id="RECT_1x3", cells=_rect(1, 3), family="rect", awkwardness=0.22),
    dict(id="RECT_1x4", cells=_rect(1, 4), family="rect", awkwardness=0.42),
    dict(id="RECT_1x5", cells=_rect(1, 5), family="rect", awkwardness=0.66),
    dict(id="RECT_2x1", cells=_rect(2, 1), family="rect", awkwardness=0.10),
    dict(id="RECT_2x2", cells=_rect(2, 2), family="rect", awkwardness=0.14),
    dict(id="RECT_2x3", cells=_rect(2, 3), family="rect", awkwardness=0.40),
    dict(id="RECT_3x1", cells=_rect(3, 1), family="rect", awkwardness=0.22),
    dict(id="RECT_3x2", cells=_rect(3, 2), family="rect", awkwardness=0.40),
    dict(id="RECT_3x3", cells=_rect(3, 3), family="rect", awkwardness=0.78),
    dict(id="RECT_4x1", cells=_rect(4, 1), family="rect", awkwardness=0.42),
    dict(id="RECT_5x1", cells=_rect(5, 1), family="rect", awkwardness=0.66),
    # --- corners (L-triomino, 4 orientations) -----------------------------
    dict(id="CORNER_TL", cells=_norm([(0, 0), (0, 1), (1, 0)]), family="corner", awkwardness=0.30),
    dict(id="CORNER_TR", cells=_norm([(0, 0), (0, 1), (1, 1)]), family="corner", awkwardness=0.30),
    dict(id="CORNER_BL", cells=_norm([(0, 0), (1, 0), (1, 1)]), family="corner", awkwardness=0.30),
    dict(id="CORNER_BR", cells=_norm([(0, 1), (1, 0), (1, 1)]), family="corner", awkwardness=0.30),
    # --- L tetromino (4 orientations) -------------------------------------
    dict(id="L4_A", cells=_norm([(0, 0), (1, 0), (2, 0), (2, 1)]), family="L", awkwardness=0.58),
    dict(id="L4_B", cells=_norm([(0, 0), (1, 0), (2, 0), (0, 1)]), family="L", awkwardness=0.58),
    dict(id="L4_C", cells=_norm([(0, 0), (0, 1), (0, 2), (1, 2)]), family="L", awkwardness=0.58),
    dict(id="L4_D", cells=_norm([(0, 0), (0, 1), (0, 2), (1, 0)]), family="L", awkwardness=0.58),
    # --- T tetromino (4 orientations) -------------------------------------
    dict(id="T4_UP", cells=_norm([(0, 0), (0, 1), (0, 2), (1, 1)]), family="T", awkwardness=0.70),
    dict(id="T4_DOWN", cells=_norm([(1, 0), (1, 1), (1, 2), (0, 1)]), family="T", awkwardness=0.70),
    dict(id="T4_LEFT", cells=_norm([(0, 0), (1, 0), (2, 0), (1, 1)]), family="T", awkwardness=0.70),
    dict(id="T4_RIGHT", cells=_norm([(0, 1), (1, 1), (2, 1), (1, 0)]), family="T", awkwardness=0.70),
    # --- S / Z tetromino (4 orientations) ---------------------------------
    dict(id="S4_H", cells=_norm([(0, 1), (0, 2), (1, 0), (1, 1)]), family="S", awkwardness=0.76),
    dict(id="Z4_H", cells=_norm([(0, 0), (0, 1), (1, 1), (1, 2)]), family="S", awkwardness=0.76),
    dict(id="S4_V", cells=_norm([(0, 0), (1, 0), (1, 1), (2, 1)]), family="S", awkwardness=0.76),
    dict(id="Z4_V", cells=_norm([(0, 1), (1, 0), (1, 1), (2, 0)]), family="S", awkwardness=0.76),
    # --- plus pentomino ---------------------------------------------------
    dict(id="PLUS5", cells=_norm([(0, 1), (1, 0), (1, 1), (1, 2), (2, 1)]), family="plus", awkwardness=0.92),
]

PIECES: Dict[str, dict] = {}
for _spec in _PIECE_SPECS:
    _cells = _norm(_spec["cells"])
    _h = max(r for r, _ in _cells) + 1
    _w = max(c for _, c in _cells) + 1
    PIECES[_spec["id"]] = dict(
        id=_spec["id"],
        cells=_cells,
        height=_h,
        width=_w,
        size=len(_cells),
        family=_spec["family"],
        awkwardness=_spec["awkwardness"],
    )

# ---------------------------------------------------------------------------
# Piece sets. A level declares which set it draws from; the engine must contain
# every shape in every set it ships.
#   blitzCore : rectangles only. Ships if Phase 1 only implemented 1010!-style
#               pieces. This is the lowest-risk fallback set.
#   premium   : rectangles + corners + L/T/S + plus. The campaign default.
# ---------------------------------------------------------------------------
PIECE_SETS: Dict[str, List[str]] = {
    "blitzCore": [pid for pid, p in PIECES.items() if p["family"] == "rect"],
    "premium": [pid for pid in PIECES],
}

DEFAULT_PIECE_SET = "premium"


def by_family(family: str) -> List[str]:
    return [pid for pid, p in PIECES.items() if p["family"] == family]


def awkwardness(piece_id: str) -> float:
    return PIECES[piece_id]["awkwardness"]


def registry_payload() -> dict:
    """Serialisable snapshot of the registry, written to registry/pieces.json."""
    return {
        "schemaVersion": "1.0.0",
        "status": "proposed",
        "note": (
            "PROPOSED piece library for BLOCKVERSE. Phase 1 must ratify or replace. "
            "Rotations are disabled; each orientation is a distinct piece ID."
        ),
        "rotationsAllowed": False,
        "defaultSet": DEFAULT_PIECE_SET,
        "sets": {name: sorted(ids) for name, ids in PIECE_SETS.items()},
        "pieces": {
            pid: {
                "cells": [[r, c] for r, c in p["cells"]],
                "height": p["height"],
                "width": p["width"],
                "size": p["size"],
                "family": p["family"],
                "awkwardness": p["awkwardness"],
            }
            for pid, p in sorted(PIECES.items())
        },
    }
