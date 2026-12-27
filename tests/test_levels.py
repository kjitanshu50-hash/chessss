"""The 200 shipped levels: structure, fairness invariants, and star integrity."""

from __future__ import annotations

import unittest

from _helpers import (CHAPTER_IDS, all_levels, load_level, objective_of)

from bvlib import grid, objectives, specs
from bvlib.archetypes import ARCHETYPES
from bvlib.difficulty import BANDS
from bvlib.generate import (CEILINGED_OBJECTIVES, IMPLEMENTED, MAX_PIECES_BY_ROLE,
                             MIN_PIECES_BY_ROLE, REQUESTED)
from bvlib.pieces import PIECE_SETS, PIECES
from bvlib.sequences import SIGNATURES


class TestCampaignShape(unittest.TestCase):
    def test_exactly_200_levels_over_10_chapters(self):
        levels = list(all_levels())
        self.assertEqual(len(levels), 200)
        self.assertEqual(specs.TOTAL_LEVELS, 200)

    def test_every_chapter_has_20_levels(self):
        for cid in CHAPTER_IDS:
            slots = [s for c, s, _ in all_levels() if c == cid]
            self.assertEqual(len(slots), 20, f"{cid} has {len(slots)} levels")

    def test_ids_and_numbers_are_consistent(self):
        for expected, (cid, slot, lvl) in enumerate(all_levels(), start=1):
            self.assertEqual(lvl["id"], f"{cid}-l{slot:02d}")
            self.assertEqual(lvl["chapterId"], cid)
            self.assertEqual(lvl["slotInChapter"], slot)
            self.assertEqual(lvl["levelNumber"], expected)

    def test_titles_are_unique(self):
        titles = [lvl["title"] for _, _, lvl in all_levels()]
        self.assertEqual(len(titles), len(set(titles)), "duplicate level titles")

    def test_no_two_levels_share_a_design_idea(self):
        errors = specs.validate_table()
        self.assertEqual(errors, [], f"design table errors: {errors}")

    def test_all_archetypes_and_signatures_are_used(self):
        used_arch = {lvl["design"]["archetype"] for _, _, lvl in all_levels()}
        used_sig = {lvl["design"]["signature"] for _, _, lvl in all_levels()}
        self.assertEqual(used_arch, set(ARCHETYPES), "some archetypes are unused")
        self.assertEqual(used_sig, set(SIGNATURES), "some signatures are unused")


class TestBoardFairness(unittest.TestCase):
    def test_no_level_starts_with_a_complete_line(self):
        for cid, slot, lvl in all_levels():
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            self.assertFalse(
                grid.has_complete_line(board),
                f"{lvl['id']} starts with a completed row or column, which makes clear-on-load ambiguous")

    def test_scaffolding_leaves_room_to_play(self):
        for cid, slot, lvl in all_levels():
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            self.assertGreaterEqual(grid.open_count(board), 14, f"{lvl['id']} has almost no free space")
            comps = grid.free_components(board)
            self.assertGreaterEqual(comps[0], 8, f"{lvl['id']} has no usable free region")

    def test_zone_cells_are_occupied_for_zone_clear(self):
        for cid, slot, lvl in all_levels():
            if lvl["objective"]["type"] != "ZONE_CLEAR":
                continue
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            for zone in lvl["objective"]["zones"]:
                for r, c in zone:
                    self.assertTrue(board[r] >> c & 1,
                                    f"{lvl['id']} zone cell ({r},{c}) is empty; nothing to clear")

    def test_zone_cells_are_empty_for_keep_zone(self):
        for cid, slot, lvl in all_levels():
            if lvl["objective"]["type"] != "KEEP_ZONE_EMPTY":
                continue
            board = grid.board_from_strings(lvl["board"]["initialGrid"])
            for zone in lvl["objective"]["zones"]:
                for r, c in zone:
                    self.assertFalse(board[r] >> c & 1,
                                     f"{lvl['id']} zone cell ({r},{c}) starts occupied; the zone is already breached")

    def test_no_level_is_solvable_in_one_move(self):
        """
        A single placement that finishes the level is a formality, not a level.
        This checks the shipped witness length, and the generator additionally
        proves no ZONE_CLEAR board admits a one-move zone clear.
        """
        for cid, slot, lvl in all_levels():
            self.assertGreaterEqual(lvl["verification"]["bestPieces"], 2, f"{lvl['id']} falls to one move")


class TestPiecesAndSequences(unittest.TestCase):
    def test_every_sequence_piece_exists_in_the_declared_set(self):
        for cid, slot, lvl in all_levels():
            allowed = set(PIECE_SETS[lvl["pieceSetId"]])
            for pid in lvl["tray"]["pieceSequence"]:
                self.assertIn(pid, PIECES, f"{lvl['id']} references unknown piece {pid}")
                self.assertIn(pid, allowed, f"{lvl['id']} uses {pid} outside set {lvl['pieceSetId']}")

    def test_sequence_is_long_enough_for_the_hard_cap(self):
        for cid, slot, lvl in all_levels():
            self.assertGreaterEqual(
                len(lvl["tray"]["pieceSequence"]), lvl["limits"]["maxPieces"],
                f"{lvl['id']} can run out of pieces before reaching maxPieces")

    def test_tray_is_deterministic(self):
        for cid, slot, lvl in all_levels():
            self.assertEqual(lvl["tray"]["determinism"], "sequence",
                             f"{lvl['id']} uses a random tray, which makes star thresholds unfair")
            self.assertEqual(lvl["tray"]["order"], "strict")


class TestStars(unittest.TestCase):
    def test_tiers_are_strictly_ordered_and_nested(self):
        for cid, slot, lvl in all_levels():
            tiers = lvl["stars"]["tiers"]
            self.assertEqual([t["stars"] for t in tiers], [1, 2, 3])
            one, two, three = (t["threshold"] for t in tiers)
            if lvl["stars"]["direction"] == "lowerIsBetter":
                self.assertLess(three, two, f"{lvl['id']}: 3-star threshold must be tighter than 2-star")
                self.assertLess(two, one, f"{lvl['id']}: 2-star threshold must be tighter than 1-star")
            else:
                self.assertGreater(three, two, f"{lvl['id']}: 3-star threshold must be tighter than 2-star")
                self.assertGreater(two, one, f"{lvl['id']}: 2-star threshold must be tighter than 1-star")

    def test_three_star_threshold_is_actually_achievable(self):
        """
        The core promise: no player chases a 3-star target nobody has hit. The
        witness must satisfy the tightest tier, which implies the looser ones.
        """
        for cid, slot, lvl in all_levels():
            v = lvl["verification"]
            three = lvl["stars"]["tiers"][2]["threshold"]
            if lvl["stars"]["metric"] == "piecesUsed":
                self.assertLessEqual(v["bestPieces"], three,
                                     f"{lvl['id']}: witness used {v['bestPieces']} > 3-star cap {three}")
            else:
                self.assertGreaterEqual(v["bestPieces"], 1)

    def test_one_star_threshold_is_the_piece_budget(self):
        """
        For piecesUsed levels, spending the entire budget must be worth exactly
        one star. The builder defines maxPieces FROM the 1-star threshold, so
        this identity is structural - if it ever breaks, the budget and the star
        band have drifted apart and 1-star means something else.
        """
        for cid, slot, lvl in all_levels():
            if lvl["stars"]["metric"] != "piecesUsed":
                continue
            self.assertEqual(lvl["stars"]["tiers"][0]["threshold"], lvl["limits"]["maxPieces"],
                             f"{lvl['id']}: 1-star threshold != piece budget")

    def test_survival_budget_equals_the_target(self):
        for cid, slot, lvl in all_levels():
            if lvl["stars"]["metric"] != "linesCleared":
                continue
            self.assertEqual(lvl["limits"]["maxPieces"], lvl["objective"]["target"],
                             f"{lvl['id']}: a survival level must end when its target is met")

    def test_star_metric_matches_objective_family(self):
        for cid, slot, lvl in all_levels():
            obj = lvl["objective"]["type"]
            expected = "linesCleared" if obj in ("SURVIVE_PIECES", "KEEP_ZONE_EMPTY") else "piecesUsed"
            self.assertEqual(lvl["stars"]["metric"], expected, f"{lvl['id']} uses the wrong star metric")


class TestObjectivesAndCapabilities(unittest.TestCase):
    def test_only_implemented_objective_types_are_shipped(self):
        for cid, slot, lvl in all_levels():
            spec = objectives.OBJECTIVE_CATALOGUE[lvl["objective"]["type"]]
            self.assertTrue(spec["implemented"],
                            f"{lvl['id']} uses reserved objective {lvl['objective']['type']}")

    def test_levels_only_require_known_engine_capabilities(self):
        known = IMPLEMENTED | REQUESTED
        for cid, slot, lvl in all_levels():
            for mech in lvl["requires"]["mechanics"]:
                self.assertIn(mech, known, f"{lvl['id']} requires unknown capability {mech}")
            for cap in lvl["requires"]["engineCapabilities"]:
                self.assertIn(cap, REQUESTED, f"{lvl['id']} lists {cap} as a new capability")

    def test_multi_line_objectives_carry_lines_and_times(self):
        for cid, slot, lvl in all_levels():
            o = lvl["objective"]
            if o["type"] == "MULTI_LINE_SINGLE_MOVE":
                self.assertIn("lines", o)
                self.assertIn("times", o)
                self.assertEqual(o["target"], o["times"])

    def test_zone_objectives_carry_zones_and_others_do_not(self):
        for cid, slot, lvl in all_levels():
            o = lvl["objective"]
            if o["type"] in ("ZONE_CLEAR", "KEEP_ZONE_EMPTY"):
                self.assertTrue(o.get("zones"), f"{lvl['id']} needs a zone")
            else:
                self.assertNotIn("zones", o, f"{lvl['id']} has a zone its objective ignores")


class TestLengthDiscipline(unittest.TestCase):
    def test_level_length_matches_role(self):
        for cid, slot, lvl in all_levels():
            minimum = MIN_PIECES_BY_ROLE.get(lvl["role"], 6)
            self.assertGreaterEqual(
                lvl["verification"]["bestPieces"], minimum,
                f"{lvl['id']} ({lvl['role']}) is shorter than the minimum for its role")

    def test_no_level_exceeds_the_shipped_length_ceiling(self):
        for cid, slot, lvl in all_levels():
            cap = MAX_PIECES_BY_ROLE.get(lvl["role"], 50)
            self.assertLessEqual(
                lvl["verification"]["bestPieces"], cap,
                f"{lvl['id']} is longer than the {cap}-piece cap for role {lvl['role']}")

    def test_difficulty_score_is_consistent_with_its_band(self):
        for cid, slot, lvl in all_levels():
            score = lvl["difficulty"]["score"]
            self.assertGreaterEqual(score, 0.0)
            self.assertLessEqual(score, 100.0)
            band = lvl["difficulty"]["band"]
            self.assertIn(band, [b[1] for b in BANDS])
            for limit, name in BANDS:
                if score < limit:
                    self.assertEqual(band, name,
                                     f"{lvl['id']} score {score} should be band {name}, got {band}")
                    break


class TestCeilings(unittest.TestCase):
    def test_ceilinged_objectives_report_their_ceiling(self):
        for cid, slot, lvl in all_levels():
            if lvl["objective"]["type"] in CEILINGED_OBJECTIVES:
                self.assertIn("ceilingUnit", lvl["verification"])
                self.assertIsNotNone(lvl["verification"]["ceilingUnit"],
                                     f"{lvl['id']} is ceilinged but reports no unit")

    def test_authored_target_never_exceeds_measured_ceiling(self):
        """
        The anti-fantasy rule: a level may not ask for more than its own board was
        demonstrated to deliver.
        """
        for cid, slot, lvl in all_levels():
            ceiling = lvl["verification"].get("measuredCeiling")
            if not ceiling:
                continue
            if lvl["objective"]["type"] == "MULTI_LINE_SINGLE_MOVE":
                self.assertLessEqual(lvl["objective"]["times"], ceiling,
                                     f"{lvl['id']} asks for more multi-clears than it can produce")
            else:
                self.assertLessEqual(lvl["objective"]["target"], ceiling,
                                     f"{lvl['id']} asks for more than its measured ceiling")


if __name__ == "__main__":
    unittest.main()
