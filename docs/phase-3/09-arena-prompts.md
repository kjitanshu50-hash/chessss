# 09 — Arena Prompts and Test Cases

Copy-paste prompts for an AI agent working on the **game client** (Phase 1) or on
**campaign expansion** (Phase 3). Each prompt is written to be self-contained: it
names the data it reads, the behaviour it must produce, and the tests that decide
whether it worked.

Rules of thumb for using these:

- Paste **one prompt per task**, not all eight.
- Attach the actual JSON for one level (e.g. `data/levels/ch06/level-20.json`) —
  a real file beats a description.
- Never accept "it works" without the acceptance test running.
- If the agent proposes changing `data/`, stop it. `data/` is generated; changes
  belong in `tools/bvlib/specs.py`.

---

## P1 — Load a level into the engine

```
Add a campaign level loader to this repo.

Read the schema at schemas/level.schema.json and one example at
data/levels/ch01/level-01.json. Implement:

  loadLevel(levelId) -> LevelState

Requirements:
1. Parse board.initialGrid (8 strings of 8 chars, "1" = filled) into the
   engine's board representation. Row 0 is the top row.
2. Set the piece sequence from tray.pieceSequence. Do not randomise it.
3. Set the piece budget from limits.maxPieces and the objective from
   objective (type, target, and lines/times or zones when present).
4. Fail loudly on: unknown objective type, unknown piece id, sequence shorter
   than maxPieces, or a starting board that already contains a completed row
   or column. Silent fallbacks are forbidden.
5. Expose objectiveText from ux for the HUD.

Acceptance:
- loadLevel("ch06-l20") yields a board with 18 filled cells, a 52-piece budget,
  and objective MULTI_LINE_SINGLE_MOVE lines=2 times=5.
- loadLevel on a level with a corrupted grid throws.
- No files under data/ are modified.
```

**Tests that must pass:** `test_every_level_has_a_solution_file`,
`test_every_sequence_piece_exists_in_the_declared_set`,
`test_no_level_starts_with_a_complete_line`.

---

## P2 — Deterministic tray dealing

```
Implement deterministic tray dealing for campaign levels.

Contract: at placement step i (0-based), the piece offered is
tray.pieceSequence[i]. The tray shows tray.size (always 3) upcoming pieces but
only the next piece is playable per placement. No shuffling. No re-rolling.

Requirements:
1. A level restarted twice deals an identical sequence, regardless of RNG state.
2. After maxPieces placements the level ends (see P5 for the loss condition).
3. Free-play / non-campaign mode may keep the existing random bag; campaign
   levels must never use it. Gate on the presence of tray.determinism ==
   "sequence".

Acceptance:
- Playing level ch05-l01 twice produces the same 15-piece order both times.
- A unit test asserts the dealt order equals tray.pieceSequence prefix.
```

**Why this is first:** every star threshold in the campaign is derived from a
specific run of a specific sequence. Random trays invalidate 600 stars.

**Tests:** `test_tray_is_deterministic`,
`test_sequence_is_long_enough_for_the_hard_cap`.

---

## P3 — Prefilled starting boards

```
Support levels that begin with blocks already on the board (159 of 200 do).

Requirements:
1. Render board.initialGrid before the first piece is dealt.
2. Do not run a clear check on the initial board. It is guaranteed by the
   builder to contain no completed line, and clearing on load would create an
   ambiguous zero-move state.
3. Assert at load time that no row or column is complete; if one is, refuse to
   start the level and log the level id. That means the data is corrupt.

Acceptance:
- ch06-l20 starts with its authored 18 cells filled and no line clearing.
- A level with an empty authored board (e.g. ch01-l01) loads with 0 filled
  cells and must not be special-cased.
- An artificially completed row in the grid causes a load failure, not a
  free clear.
```

**Tests:** `test_no_level_starts_with_a_complete_line`,
`test_scaffolding_leaves_room_to_play`.

---

## P4 — Count simultaneous line clears (the combo bug)

```
Audit the line-clear function and make it report how many lines cleared at once.

Context: 22 campaign levels require "clear 2+ lines with a single placement".
A placement can complete one row AND one column simultaneously; that is 2 lines,
1 move.

Requirements:
1. clearLines(board) must return the count of cleared lines, not just a boolean.
2. A row and a column clearing together count as 2. Do not deduplicate them by
   cell or by index - they are different lines.
3. Emit a per-placement event carrying that count, so the objective evaluator
   can record MULTI_LINE_SINGLE_MOVE progress and COMBO_DEPTH streaks.

Acceptance:
- A board with a full row and a full column, completed by one placement,
  reports 2.
- Level ch06-l01 ("Double Tap") becomes completable: one 2-line placement
  finishes it.
```

**The failure mode this prevents:** if rows and columns are stored in one set that
is overwritten, every multi-line level silently becomes unreachable while
everything still "works". That bug was found and fixed in this repo's own engine
(`test_row_and_column_clear_together`).

---

## P5 — Objective evaluation, including the two failure states

```
Implement objective completion and failure for all ten shipped types.

Completion (per placement, after clearing):
  CLEAR_LINES / CLEAR_ROWS / CLEAR_COLS  lines or axis clears >= target
  EXACT_LINES                            lines == target exactly
  PERFECT_CLEAR                          board empty, counted up to target
  COMBO_DEPTH                            consecutive placements each clearing
                                         >= target in a row
  MULTI_LINE_SINGLE_MOVE                 placements clearing >= lines, >= times
  SURVIVE_PIECES                         placements >= target without topping out
  ZONE_CLEAR                             every cell in every zone is empty
  KEEP_ZONE_EMPTY                        placements >= target with zero zone cells
                                         ever filled

Failure:
1. topOutFails: no piece in the remaining sequence fits anywhere -> loss.
   Run this after every placement, before offering the next piece.
2. EXACT_LINES overshoot: lines > target -> immediate loss with a DISTINCT
   reason (not a generic game over). The HUD must say "over-cleared".
3. KEEP_ZONE_EMPTY intrusion: any placement filling a zone cell -> loss.
4. Budget exhaustion: maxPieces placements without completion -> loss.

Acceptance:
- Each of the ten types completes on its boss level using the shipped witness
  in data/solutions/ (replay it move by move through the evaluator).
- EXACT_LINES reports "over-cleared", not "game over", when the player clears
  one line too many.
- SURVIVE_PIECES ends in success exactly at placement N, and does not require
  an empty board.
```

**Tests:** `test_every_witness_completes_its_objective`,
`test_exact_lines_fails_on_overshoot`, `test_keep_zone_fails_on_intrusion`,
`test_no_witness_violates_a_hard_rule`.

---

## P6 — Award stars from the shipped thresholds

```
Implement star awarding. Do not invent thresholds.

Each level ships stars.metric, stars.direction and three tiers.

Requirements:
1. metric "piecesUsed", direction "lowerIsBetter": award 3 stars if
   piecesUsed <= tier[3].threshold, else 2 if <= tier[2], else 1 if
   <= tier[1], else 0 (level not completed).
2. metric "linesCleared", direction "higherIsBetter": award 3 if
   lines >= tier[3].threshold, and so on downward.
3. Tiers are nested, so evaluate from the tightest down and return the first
   match. Never sum or average tiers.
4. Display the metric next to the stars. On survival levels the 3-star tier
   shows MORE pieces than the 1-star tier because the metric is lines; without
   the label this looks like a bug.
5. Awards are per level, best-ever: replaying worse must never lower a record.

Acceptance:
- Replaying ch06-l20's witness (40 pieces) awards 3 stars; a 44-piece run
  awards 2; a 52-piece run awards 1; 53+ is impossible (budget).
- A SURVIVE_PIECES level awards 3 stars at 4 lines cleared and 1 at 2.
- Star counts persist across app restarts.
```

**Tests:** `test_tiers_are_strictly_ordered_and_nested`,
`test_three_star_threshold_is_actually_achievable`,
`test_star_metric_matches_objective_family`.

---

## P7 — Campaign map and progression

```
Build the level-select screen from data/campaign.json.

Requirements:
1. Ten chapters, in order, each with 20 levels. Show name and accent colour
   from campaign.json.
2. A level is unlocked when the previous level in the same chapter has >= 1
   star; chapter 1 level 1 is always unlocked.
3. A chapter is unlocked when the previous chapter has >= 60% of its 60 stars.
4. Show 1-3 filled stars per level, and a total per chapter.
5. Never gate anything on 3 stars.

Acceptance:
- Fresh save: exactly one level is playable.
- Completing ch01-l01 with 1 star unlocks ch01-l02, not ch02-l01.
- A chapter with 36/60 stars unlocks the next chapter.
```

---

## P8 — Expand the campaign from 200 to 400 levels

```
Add chapters 11-20 to tools/bvlib/specs.py, following the existing chapter
structure exactly.

Read docs/phase-3/04-campaign-map.md and docs/phase-3/07-expansion-to-2000.md
first. Then:

1. Read the existing CHAPTERS table and the L() helper signature.
2. Author 10 new chapters of 20 levels using COMBINATION ideas: a primary
   objective from the existing ten, plus a secondary constraint that already
   exists (a protected zone, a starvation tray, a near-full board). Do not
   invent new objective types.
3. Respect the slot grammar: 1-2 tutorial, 3 introduction, 7 and 13 recovery,
   18 skillCheck, 19 gauntlet, 20 boss.
4. Every row needs a unique title and a unique (archetype, objective, target)
   key. validate_table() must return zero errors.
5. Rebuild: python3 tools/build_campaign.py --report
6. Report, for each new chapter: mean difficulty, first-5 vs last-5
   progression, any clamped targets, any level that hit a solver minimum.

Do not accept a build with clamped targets. A clamp means an authored target
exceeded what the board could deliver - fix the spec row, not the clamp.
```

**Acceptance:** `python3 -m unittest discover -s tests` passes with the extended
table, `Built N/N levels ... 0 failed`, `TARGET CLAMPS: 0`.

**Warning:** this prompt is the one most likely to produce plausible-looking
garbage. Insist on the difficulty report and read the NEW chapters' tables before
believing the output.

---

## Reusable test cases

The suite in `tests/` is the acceptance harness. If a vendor or an agent needs a
checklist rather than code, this is it:

| # | Case | Expected |
|---|---|---|
| 1 | Load every level | 200 parse, validate against schema, 0 errors |
| 2 | Replay every witness | 200/200 complete their objective exactly on the last move |
| 3 | Witness legality | no illegal placement, no zone violation, no overshoot |
| 4 | Lines-cleared honesty | published `linesCleared` equals simulated clears |
| 5 | Star tiers | strictly nested, 3★ achievable, metric matches objective |
| 6 | 1★ identity | `tiers[0].threshold == limits.maxPieces` for piecesUsed levels |
| 7 | Budget sufficiency | `len(pieceSequence) >= maxPieces` |
| 8 | No one-move levels | none completable in a single placement |
| 9 | Clean starts | no level begins with a completed row or column |
| 10 | Zone sanity | ZONE_CLEAR zones filled at start; KEEP zones empty |
| 11 | Length discipline | every level within its role's min/max piece band |
| 12 | Anti-repetition | unique titles; no duplicate (archetype, objective, target) |
| 13 | Coverage | all 21 archetypes and 9 signatures used at least once |
| 14 | Capability safety | no level requires an unimplemented objective or mechanic |
| 15 | Ceiling honesty | no authored target exceeds its measured ceiling |

Run them all:

```bash
python3 -m unittest discover -s tests -v
```
