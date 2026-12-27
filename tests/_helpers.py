"""
Shared helpers for the Phase 3 test suite.

Run everything with:
    python3 -m unittest discover -s tests -v

No third-party packages required. The suite is the CI gate on the DESIGN DATA:
it re-derives victory conditions from the shipped JSON and replays every witness,
so a hand-edited level file that no longer works fails here rather than in front
of a player.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from bvlib import grid, objectives  # noqa: E402
from bvlib.pieces import PIECES  # noqa: E402

LEVELS_DIR = ROOT / "data" / "levels"
SOLUTIONS_DIR = ROOT / "data" / "solutions"
CHAPTER_IDS = [f"ch{i:02d}" for i in range(1, 11)]


def level_path(chapter_id: str, slot: int) -> Path:
    return LEVELS_DIR / chapter_id / f"level-{slot:02d}.json"


def load_level(chapter_id: str, slot: int) -> dict:
    return json.loads(level_path(chapter_id, slot).read_text())


def all_levels():
    """Yield (chapter_id, slot, payload) in campaign order."""
    for cid in CHAPTER_IDS:
        for slot in range(1, 21):
            p = level_path(cid, slot)
            if p.exists():
                yield cid, slot, json.loads(p.read_text())


def load_solution(level_id: str) -> dict:
    return json.loads((SOLUTIONS_DIR / f"{level_id}.solution.json").read_text())


def objective_of(level: dict):
    return objectives.build(level["objective"])


def replay_level(level: dict, solution: dict):
    """
    Replay a witness against a level, returning (completed, progress, peak_lines).

    This deliberately re-implements the replay from the JSON alone - board from
    initialGrid, objective from the objective block, moves from the solution - so
    it validates the DATA, not the generator's internal state.
    """
    board = grid.board_from_strings(level["board"]["initialGrid"])
    obj = objective_of(level)
    prog = objectives.Progress()
    peak = 0
    for mv in solution["moves"]:
        p = PIECES[mv["piece"]]
        if not grid.can_place(board, p["cells"], mv["row"], mv["col"]):
            return False, prog, peak
        cells = [(mv["row"] + dr, mv["col"] + dc) for dr, dc in p["cells"]]
        new_board, lines, cr, cc = grid.place(board, p, mv["row"], mv["col"])
        if lines != mv["linesCleared"]:
            return False, prog, peak
        prog = objectives.apply_placement(prog, obj, board, new_board, cells, lines, cr, cc)
        peak = max(peak, lines)
        board = new_board
    return objectives.is_complete(obj, prog), prog, peak
