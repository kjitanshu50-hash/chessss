"""
Unit tests for the shared model: board arithmetic, objectives, difficulty,
piece registry and sequence signatures.

These are the parts Phase 1 will re-implement, so they are pinned here with
concrete examples rather than assertions about the campaign data.
"""

from __future__ import annotations

import random
import unittest

from _helpers import ROOT  # noqa: F401  (ensures tools/ is importable)

from bvlib import difficulty, grid, objectives
from bvlib.pieces import PIECES, PIECE_SETS, registry_payload
from bvlib.sequences import SIGNATURES, sample, weights_for


class TestBoard(unittest.TestCase):
    def test_roundtrip_strings(self):
        rows = ["01000000", "01000000", "11111111", "00000000",
                "00000000", "00000000", "00000000", "00000000"]
        board = grid.board_from_strings(rows)
        self.assertEqual(grid.board_to_strings(board), rows)

    def test_complete_row_clears(self):
        board = grid.board_from_strings(["11111110"] + ["0" * 8] * 7)
        new_board, lines, cr, cc = grid.place(board, PIECES["RECT_1x1"], 0, 7)
        self.assertEqual(lines, 1)
        self.assertEqual(cr, [0])
        self.assertTrue(grid.is_empty(new_board))

    def test_row_and_column_clear_together(self):
        # A full column plus a row missing one cell: one piece completes both.
        rows = ["11111111"] + ["10000000"] * 7
        board = grid.board_from_strings(rows)
        new_board, lines, cr, cc = grid.place(board, PIECES["RECT_1x1"], 0, 0)
        self.assertEqual(lines, 2, "completing a row and a column at once must count twice")
        self.assertEqual(sorted(cc), [0])
        self.assertEqual(cr, [0])

    def test_pieces_cannot_overlap_or_leave_the_board(self):
        board = grid.board_from_strings(["10000000"] + ["0" * 8] * 7)
        self.assertFalse(grid.can_place(board, PIECES["RECT_1x1"]["cells"], 0, 0))
        self.assertFalse(grid.can_place(board, PIECES["RECT_1x5"]["cells"], 0, 5))
        self.assertTrue(grid.can_place(board, PIECES["RECT_1x5"]["cells"], 0, 3))

    def test_top_out_detection(self):
        # Only (0,0) is free; nothing but a 1x1 fits.
        rows = ["01111111"] + ["1" * 8] * 7
        board = grid.board_from_strings(rows)
        self.assertTrue(grid.any_fits(board, ["RECT_1x1"], PIECES))
        self.assertFalse(grid.any_fits(board, ["RECT_2x2", "RECT_1x2"], PIECES))

    def test_line_threats_detects_stacked_gaps(self):
        # Three rows each missing only column 0: one 3x1 bar clears all three.
        rows = ["01111111", "01111111", "01111111"] + ["0" * 8] * 5
        t = grid.line_threats(grid.board_from_strings(rows))
        self.assertEqual(t["aligned"], 3)
        self.assertGreaterEqual(t["aligned_pairs"], 3)


class TestObjectives(unittest.TestCase):
    def _progress(self, **kw):
        p = objectives.Progress()
        for k, v in kw.items():
            setattr(p, k, v)
        return p

    def test_clear_lines_completes_at_target(self):
        obj = objectives.Objective("CLEAR_LINES", 5)
        self.assertFalse(objectives.is_complete(obj, self._progress(lines_cleared=4)))
        self.assertTrue(objectives.is_complete(obj, self._progress(lines_cleared=5)))

    def test_exact_lines_fails_on_overshoot(self):
        obj = objectives.Objective("EXACT_LINES", 5)
        self.assertTrue(objectives.is_complete(obj, self._progress(lines_cleared=5)))
        self.assertTrue(objectives.is_failed(obj, self._progress(lines_cleared=6)),
                        "over-clearing an exact-count level must be a failure, not a win")

    def test_axis_objectives_ignore_the_other_axis(self):
        rows_obj = objectives.Objective("CLEAR_ROWS", 3)
        p = self._progress(cols_cleared=9, lines_cleared=9)
        self.assertFalse(objectives.is_complete(rows_obj, p),
                         "column clears must not satisfy a row objective")

    def test_keep_zone_fails_on_intrusion(self):
        obj = objectives.Objective("KEEP_ZONE_EMPTY", 10, zones=(((3, 3), (3, 4)),))
        self.assertTrue(objectives.is_failed(obj, self._progress(zone_violations=1)))

    def test_zone_clear_needs_every_zone_cell(self):
        zone = ((3, 3), (3, 4))
        obj = objectives.Objective("ZONE_CLEAR", 1, zones=(zone,))
        self.assertFalse(objectives.is_complete(obj, self._progress(zone_cleared={(3, 3)})))
        self.assertTrue(objectives.is_complete(obj, self._progress(zone_cleared={(3, 3), (3, 4)})))

    def test_multi_line_counts_only_qualifying_clears(self):
        obj = objectives.Objective("MULTI_LINE_SINGLE_MOVE", 2, lines=3, times=2)
        self.assertFalse(objectives.is_complete(obj, self._progress(multi_line_events=[3, 2])))
        self.assertTrue(objectives.is_complete(obj, self._progress(multi_line_events=[3, 3])))

    def test_reserved_objectives_are_marked_unimplemented(self):
        for name in ("SCORE_TARGET", "CLEAR_COLOR", "DESTROY_OBSTACLE", "USE_POWERUP"):
            self.assertFalse(objectives.OBJECTIVE_CATALOGUE[name]["implemented"],
                             f"{name} must stay reserved until Phase 1/2 ships it")


class TestDifficulty(unittest.TestCase):
    def test_score_is_bounded_and_bands_are_ordered(self):
        for fill in (0.0, 0.3, 0.9):
            d = difficulty.compute(fill_ratio=fill, fragmentation=0.0, unplaceable_ratio=0.0,
                                   objective_type="CLEAR_LINES", target=5,
                                   sequence_awkwardness=0.3, best_pieces=10, budget=20)
            self.assertGreaterEqual(d["score"], 0.0)
            self.assertLessEqual(d["score"], 100.0)
            self.assertEqual(d["band"], difficulty.band(d["score"]))

    def test_harder_inputs_raise_the_score(self):
        base = dict(fragmentation=0.0, unplaceable_ratio=0.0, objective_type="CLEAR_LINES",
                    target=5, sequence_awkwardness=0.3, best_pieces=10, budget=20)
        easy = difficulty.compute(fill_ratio=0.05, **base)["score"]
        hard = difficulty.compute(fill_ratio=0.6, **base)["score"]
        self.assertGreater(hard, easy)

    def test_tightness_uses_measured_capacity_when_known(self):
        base = dict(fill_ratio=0.0, fragmentation=0.0, unplaceable_ratio=0.0,
                    objective_type="SURVIVE_PIECES", sequence_awkwardness=0.3,
                    best_pieces=18, budget=18)
        loose = difficulty.compute(target=8, capacity=40, **base)["components"]["tight"]
        tight = difficulty.compute(target=18, capacity=20, **base)["components"]["tight"]
        self.assertLess(loose, tight)

    def test_corner_zone_is_less_severe_than_central_zone(self):
        corner = difficulty.zone_severity([(0, 0), (0, 1), (1, 0), (1, 1)])
        centre = difficulty.zone_severity([(3, 3), (3, 4), (4, 3), (4, 4)])
        self.assertLess(corner, centre)


class TestPieceRegistry(unittest.TestCase):
    def test_shapes_are_normalised_and_within_the_board(self):
        for pid, p in PIECES.items():
            rows = [r for r, _ in p["cells"]]
            cols = [c for _, c in p["cells"]]
            self.assertEqual(min(rows), 0, f"{pid} is not normalised to row 0")
            self.assertEqual(min(cols), 0, f"{pid} is not normalised to col 0")
            self.assertLessEqual(max(rows), grid.ROWS - 1)
            self.assertLessEqual(max(cols), grid.COLS - 1)
            self.assertEqual(p["height"], max(rows) + 1)
            self.assertEqual(p["width"], max(cols) + 1)
            self.assertEqual(p["size"], len(p["cells"]))

    def test_blitz_core_is_a_subset_of_premium(self):
        self.assertTrue(set(PIECE_SETS["blitzCore"]) <= set(PIECE_SETS["premium"]))
        self.assertTrue(all(PIECES[p]["family"] == "rect" for p in PIECE_SETS["blitzCore"]))

    def test_registry_payload_round_trips_shapes(self):
        payload = registry_payload()
        for pid, data in payload["pieces"].items():
            self.assertEqual([tuple(c) for c in data["cells"]], list(PIECES[pid]["cells"]))


class TestSequenceSignatures(unittest.TestCase):
    def test_every_signature_produces_valid_pieces(self):
        for name in SIGNATURES:
            for step in range(12):
                pid = sample(name, step, random.Random(step), PIECE_SETS["premium"])
                self.assertIn(pid, PIECES, f"{name} dealt unknown piece {pid}")

    def test_gentle_is_gentler_than_awkward(self):
        avg = lambda sig: sum(PIECES[sample(sig, i, random.Random(i), PIECE_SETS["premium"])]["awkwardness"]
                              for i in range(300)) / 300
        self.assertLess(avg("gentle"), avg("awkward"))

    def test_starvation_withholds_filler_pieces(self):
        for step in range(200):
            pid = sample("starvation", step, random.Random(step), PIECE_SETS["premium"])
            self.assertNotIn(pid, ("RECT_1x1", "RECT_1x2"),
                             "starvation must never deal a filler piece")

    def test_signature_is_deterministic_for_a_seed(self):
        a = [sample("roller", i, random.Random(7), PIECE_SETS["premium"]) for i in range(30)]
        b = [sample("roller", i, random.Random(7), PIECE_SETS["premium"]) for i in range(30)]
        self.assertEqual(a, b)

    def test_weights_never_go_negative(self):
        for name in SIGNATURES:
            for step in range(20):
                for val in weights_for(name, step, random.Random(step), PIECE_SETS["premium"]).values():
                    self.assertGreater(val, 0.0)


if __name__ == "__main__":
    unittest.main()
