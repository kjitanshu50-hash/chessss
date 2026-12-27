"""
Witness replay: the test that makes the whole campaign trustworthy.

Every level ships a solution file. Here those solutions are replayed from the
level's own JSON - starting grid, piece shapes, move list - with no access to
generator internals. If a witness no longer completes its objective, the level
is unshippable and this fails.

This doubles as the engine conformance fixture: when Phase 1 exists, its engine
should replay these same files and reach the same states.
"""

from __future__ import annotations

import unittest

from _helpers import all_levels, load_solution, replay_level

from bvlib import grid, objectives
from bvlib.pieces import PIECES


class TestWitnessReplay(unittest.TestCase):
    def test_every_level_has_a_solution_file(self):
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            self.assertEqual(sol["levelId"], lvl["id"])
            self.assertTrue(sol["moves"], f"{lvl['id']} has an empty witness")

    def test_every_witness_completes_its_objective(self):
        failures = []
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            completed, prog, _peak = replay_level(lvl, sol)
            if not completed:
                failures.append(
                    f"{lvl['id']} ({lvl['objective']['type']} target={lvl['objective']['target']}): "
                    f"replay ended at progress {objectives.progress_fraction(objective_of(lvl), prog):.2f}")
        self.assertEqual(failures, [], "witnesses failed to complete:\n  " + "\n  ".join(failures))

    def test_witness_piece_count_matches_the_level_file(self):
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            self.assertEqual(sol["piecesUsed"], len(sol["moves"]), f"{lvl['id']} piece count wrong")
            self.assertEqual(sol["piecesUsed"], lvl["verification"]["bestPieces"],
                             f"{lvl['id']} witness length disagrees with its verification block")

    def test_witness_only_uses_dealt_pieces_in_order(self):
        """A witness must be achievable from the level's own sequence."""
        for cid, slot, lvl in all_levels():
            seq = lvl["tray"]["pieceSequence"]
            sol = load_solution(lvl["id"])
            for i, mv in enumerate(sol["moves"]):
                self.assertLess(i, len(seq), f"{lvl['id']} witness runs past the dealt sequence")
                self.assertEqual(mv["piece"], seq[i],
                                 f"{lvl['id']} move {i} uses {mv['piece']} but the tray dealt {seq[i]}")

    def test_no_witness_violates_a_hard_rule(self):
        """Zone protection and exact-count overshoot must both hold on replay."""
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            obj = objectives.build(lvl["objective"])
            prog = objectives.Progress()
            for mv in sol["moves"]:
                p = PIECES[mv["piece"]]
                self.assertTrue(grid.can_place(board, p["cells"], mv["row"], mv["col"]),
                                f"{lvl['id']} places {mv['piece']} illegally")
                cells = [(mv["row"] + dr, mv["col"] + dc) for dr, dc in p["cells"]]
                new_board, lines, cr, cc = grid.place(board, p, mv["row"], mv["col"])
                prog = objectives.apply_placement(prog, obj, board, new_board, cells, lines, cr, cc)
                self.assertFalse(objectives.is_failed(obj, prog),
                                 f"{lvl['id']} witness breaks its own objective rules")
                board = new_board

    def test_witness_completes_exactly_at_the_last_move(self):
        """
        Not merely "at or before the end": the star threshold is derived from the
        exact finishing move, so an earlier completion would mean the published
        best is wrong.
        """
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            obj = objectives.build(lvl["objective"])
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            prog = objectives.Progress()
            for i, mv in enumerate(sol["moves"]):
                p = PIECES[mv["piece"]]
                cells = [(mv["row"] + dr, mv["col"] + dc) for dr, dc in p["cells"]]
                new_board, lines, cr, cc = grid.place(board, p, mv["row"], mv["col"])
                prog = objectives.apply_placement(prog, obj, board, new_board, cells, lines, cr, cc)
                board = new_board
                if i < len(sol["moves"]) - 1:
                    self.assertFalse(objectives.is_complete(obj, prog),
                                     f"{lvl['id']} actually completes at move {i + 1}, "
                                     f"before the published {len(sol['moves'])}")

    def test_lines_cleared_claims_match_reality(self):
        for cid, slot, lvl in all_levels():
            sol = load_solution(lvl["id"])
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            for i, mv in enumerate(sol["moves"]):
                p = PIECES[mv["piece"]]
                board, lines, _cr, _cc = grid.place(board, p, mv["row"], mv["col"])
                self.assertEqual(lines, mv["linesCleared"],
                                 f"{lvl['id']} move {i} claims {mv['linesCleared']} lines, cleared {lines}")


class TestPerfectClearInvariant(unittest.TestCase):
    def test_perfect_clear_levels_end_on_an_empty_board(self):
        for cid, slot, lvl in all_levels():
            if lvl["objective"]["type"] != "PERFECT_CLEAR":
                continue
            sol = load_solution(lvl["id"])
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            for mv in sol["moves"]:
                p = PIECES[mv["piece"]]
                board, _l, _cr, _cc = grid.place(board, p, mv["row"], mv["col"])
            self.assertTrue(grid.is_empty(board), f"{lvl['id']} does not finish on an empty board")


if __name__ == "__main__":
    unittest.main()
