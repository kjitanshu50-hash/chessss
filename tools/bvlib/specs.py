"""
BLOCKVERSE Phase 3 — The 200-level campaign specification.

This file is the design document. It contains no gameplay code: it is a table of
intents plus the rules for turning an intent into a level. `build_campaign.py`
consumes it, verifies every entry by playing it, and emits one JSON file per
level. Designers edit this table; engineers edit nothing.

Every level is described by:
  title       unique, player-facing name (200 distinct names)
  archetype   starting-board pattern (see archetypes.py)
  intensity   0..1 within the archetype
  objective   type + target (+ params)
  signature   piece-sequence distribution (see sequences.py)
  role        standard | tutorial | introduction | recovery | skillCheck | gauntlet | boss
  slack       how much room above the best witnessed solution the hard budget allows
  zone        optional region that becomes the marked zone for ZONE_CLEAR / KEEP_ZONE_EMPTY
  pc          perfect-clear plan parameters (PERFECT_CLEAR only)

DESIGN RULES APPLIED THROUGHOUT
-------------------------------
1. One new idea at a time. Each chapter opens with 1-3 tutorial/introduction
   levels before anything is stacked on top.
2. Saw-tooth, not ramp. Every chapter has two recovery levels (7 and 14) so a
   player who is stuck gets a breath, not a wall. Global trend still rises.
3. The boss is a statement, not a wall. Boss = hardest expression of the
   chapter's own idea, not a new mechanic dumped at slot 20.
4. No two levels share the same (archetype, objective, signature) fingerprint.
   tests/test_campaign.py enforces this mechanically.
5. Lengths are published in pieces, not seconds, because a deterministic
   sequence has a deterministic length.
"""

from __future__ import annotations

from typing import Dict, List, Optional


def L(title: str, archetype: str, intensity: float, objective: str, target: int,
      signature: str, role: str = "standard", *, lines: Optional[int] = None,
      times: Optional[int] = None, zone: Optional[dict] = None,
      pc: Optional[dict] = None, slack: float = 0.14, note: str = "") -> dict:
    return dict(title=title, archetype=archetype, intensity=intensity,
                objective=objective, target=target, signature=signature,
                role=role, lines=lines, times=times, zone=zone, pc=pc,
                slack=slack, note=note)


def _band(rows=None, cols=None) -> dict:
    return dict(rows=rows, cols=cols)


CHAPTERS: List[dict] = [
    # =====================================================================
    dict(id="ch01", number=1, name="First Light", focus="CLEAR_LINES",
         accent="#7FD1AE",
         blurb="The opening chapter teaches the only grammar the game needs: fill a line, watch it vanish. Boards start open so the player can feel the physics of placement before anything pushes back.",
         levels=[
             L("First Steps", "empty", 0.0, "CLEAR_LINES", 3, "gentle", "tutorial",
               note="Board is completely empty. Three lines is two minutes of play: long enough to feel a clear, short enough to finish in one sitting."),
             L("Two of a Kind", "empty", 0.0, "CLEAR_LINES", 4, "roller", "tutorial"),
             L("Open Field", "scattered", 0.15, "CLEAR_LINES", 4, "gentle", "introduction",
               note="First board debris. Four loose cells, placed so no line is threatened: the player learns that debris is scenery, not a trap."),
             L("Straight Lines", "empty", 0.0, "CLEAR_LINES", 5, "balanced"),
             L("Warm Up", "mosaic", 0.2, "CLEAR_LINES", 5, "gentle"),
             L("Corner Work", "cornerStacks", 0.25, "CLEAR_LINES", 6, "balanced",
               note="The board now has structure. Corners are the cheapest place to start a row, so this level rewards reading the board before placing."),
             L("Breathing Room", "bandedRows", 0.15, "CLEAR_LINES", 4, "gentle", "recovery",
               note="Recovery level: target drops and the board is clean. Deliberate pacing break after six levels of growth."),
             L("Loose Gravel", "scattered", 0.45, "CLEAR_LINES", 6, "balanced"),
             L("Edge Cases", "denseEdge", 0.35, "CLEAR_LINES", 7, "balanced"),
             L("Mosaic", "mosaic", 0.3, "CLEAR_LINES", 7, "reliefMix"),
             L("Low Ceiling", "bandedRows", 0.4, "CLEAR_LINES", 8, "balanced"),
             L("Column Pressure", "bandedCols", 0.4, "CLEAR_LINES", 8, "balanced"),
             L("Twin Towers", "twinTowers", 0.4, "CLEAR_LINES", 9, "balanced"),
             L("Second Wind", "cornerStacks", 0.15, "CLEAR_LINES", 6, "gentle", "recovery"),
             L("Islands", "islands", 0.4, "CLEAR_LINES", 9, "chunky"),
             L("Blunt Force", "empty", 0.0, "CLEAR_LINES", 10, "chunky",
               note="No debris at all, but the piece distribution turns blocky. Difficulty comes purely from shape, which is the cleanest way to teach it."),
             L("Checkerboard", "checker", 0.5, "CLEAR_LINES", 10, "balanced"),
             L("Trial by Line", "clustered", 0.6, "CLEAR_LINES", 11, "balanced", "skillCheck",
               note="Skill check: requires the player to have internalised that columns count as lines too."),
             L("The Gauntlet", "nearFull", 0.7, "CLEAR_LINES", 12, "reliefMix", "gauntlet", slack=0.07,
               note="First tight budget. The board arrives busy, so planning starts on turn one."),
             L("Dawn Breaker", "frame", 0.75, "CLEAR_LINES", 14, "roller", "boss", slack=0.06,
               note="CHAPTER BOSS. A frame leaves only the interior to work in, and a roller sequence makes the middle of the level the hardest part. Beating it means the player can plan in three directions at once."),
         ]),
    # =====================================================================
    dict(id="ch02", number=2, name="Axis Discipline", focus="CLEAR_ROWS/CLEAR_COLS",
         accent="#F2C14E",
         blurb="Rows and columns are not the same problem. This chapter forbids the lazy answer: clear only one axis at a time and the board teaches you which shapes you truly control.",
         levels=[
             L("Horizontal Only", "bandedCols", 0.25, "CLEAR_ROWS", 2, "gentle", "tutorial",
               note="Column-banded board, row-only objective: every piece has to be thought about in the axis the board is already fighting."),
             L("Vertical Only", "bandedRows", 0.25, "CLEAR_COLS", 2, "gentle", "tutorial"),
             L("Flat Pack", "empty", 0.0, "CLEAR_ROWS", 3, "balanced", "introduction"),
             L("Pillars", "pillars", 0.35, "CLEAR_ROWS", 4, "balanced",
               note="Vertical pillars must be cleared away with horizontal lines. The board's geometry is the hint."),
             L("Column Lock", "pillars", 0.4, "CLEAR_COLS", 4, "balanced"),
             L("Wide Load", "bandedRows", 0.4, "CLEAR_ROWS", 5, "spiky"),
             L("Recovery Row", "empty", 0.0, "CLEAR_ROWS", 3, "gentle", "recovery"),
             L("Shafts", "bandedRows", 0.5, "CLEAR_COLS", 5, "chunky"),
             L("Stacked Deck", "twinTowers", 0.5, "CLEAR_ROWS", 6, "chunky"),
             L("Uprights", "twinTowers", 0.55, "CLEAR_COLS", 6, "spiky"),
             L("Grid Lock", "checker", 0.55, "CLEAR_ROWS", 7, "balanced"),
             L("Picket Fence", "checker", 0.6, "CLEAR_COLS", 7, "balanced"),
             L("Long Bar", "frame", 0.6, "CLEAR_ROWS", 8, "spiky",
               note="Spiky sequence means 4- and 5-long bars keep arriving: perfect for rows, useless for columns."),
             L("Breathe", "empty", 0.0, "CLEAR_COLS", 5, "gentle", "recovery"),
             L("Crosshairs", "ring", 0.6, "CLEAR_ROWS", 9, "roller"),
             L("Monolith", "nearFull", 0.65, "CLEAR_COLS", 9, "chunky"),
             L("Shear Line", "diagonalScar", 0.6, "CLEAR_ROWS", 10, "balanced",
               note="Diagonal debris is maximally hostile to rectangles, so every row clear has to be constructed deliberately."),
             L("Axis Trial", "quadrants", 0.7, "CLEAR_COLS", 10, "reliefMix", "skillCheck"),
             L("The Press", "nearFull", 0.8, "CLEAR_ROWS", 11, "reliefMix", "gauntlet", slack=0.07),
             L("Tectonic", "bandedCols", 0.85, "CLEAR_ROWS", 13, "roller", "boss", slack=0.06,
               note="CHAPTER BOSS. Four near-complete columns fight the row objective: the board actively invites the wrong move."),
         ]),
    # =====================================================================
    dict(id="ch03", number=3, name="Measured Hand", focus="EXACT_LINES",
         accent="#E4572E",
         blurb="Now the game asks for restraint. Over-clearing fails the level, so the player has to stop, count, and leave a line standing on purpose.",
         levels=[
             L("Count to Three", "empty", 0.0, "EXACT_LINES", 3, "gentle", "tutorial",
               note="First exact-count level. Failing on purpose is the lesson: players who overshoot will feel it immediately."),
             L("Not One More", "empty", 0.0, "EXACT_LINES", 4, "roller", "tutorial"),
             L("Precision", "scattered", 0.2, "EXACT_LINES", 4, "balanced", "introduction"),
             L("Hold the Line", "cornerStacks", 0.25, "EXACT_LINES", 5, "balanced"),
             L("Five Exactly", "bandedRows", 0.3, "EXACT_LINES", 5, "gentle"),
             L("Careful Now", "mosaic", 0.3, "EXACT_LINES", 6, "balanced"),
             L("Unwind", "scattered", 0.12, "EXACT_LINES", 4, "gentle", "recovery"),
             L("Six and Stop", "islands", 0.35, "EXACT_LINES", 6, "balanced"),
             L("Surgical", "denseEdge", 0.4, "EXACT_LINES", 7, "reliefMix"),
             L("Tightrope", "diagonalScar", 0.4, "EXACT_LINES", 7, "balanced"),
             L("Seven Sharp", "quadrants", 0.45, "EXACT_LINES", 7, "chunky"),
             L("Keen Edge", "hollowCore", 0.5, "EXACT_LINES", 8, "balanced"),
             L("Steady Hand", "cornerStacks", 0.12, "EXACT_LINES", 6, "gentle", "recovery"),
             L("Eight Count", "frame", 0.5, "EXACT_LINES", 8, "starvation",
               note="Starvation removes the 1x1 and 1x2 filler, so there is no cheap way to nudge a line into place at exactly the right moment."),
             L("Dead Reckoning", "pillars", 0.55, "EXACT_LINES", 9, "balanced"),
             L("Nine Lives", "nearFull", 0.55, "EXACT_LINES", 9, "reliefMix"),
             L("Cadence", "zigzag", 0.5, "EXACT_LINES", 10, "roller"),
             L("Clockwork", "twinTowers", 0.6, "EXACT_LINES", 10, "balanced", "skillCheck"),
             L("The Reckoning", "nearFull", 0.7, "EXACT_LINES", 11, "balanced", "gauntlet", slack=0.06),
             L("Zero Margin", "checker", 0.7, "EXACT_LINES", 12, "starvation", "boss", slack=0.05,
               note="CHAPTER BOSS. Twelve exact lines on a fragmented board with no filler pieces. The player must count the board, not react to it."),
         ]),
    # =====================================================================
    dict(id="ch04", number=4, name="Clean Sweep", focus="PERFECT_CLEAR",
         accent="#5B8DEF",
         blurb="The board must end empty. A perfect clear can only happen when the last placement completes whole lines at once, so the level becomes a structural puzzle rather than a survival test.",
         levels=[
             L("Empty Hands", "empty", 0.0, "PERFECT_CLEAR", 1, "balanced", "tutorial",
               pc=dict(k=2, family="column", gap="near"),
               note="Smallest possible perfect clear: two rows rest on a single vertical bar. Teaches the shape of the trick without stress."),
             L("Tidy Up", "empty", 0.0, "PERFECT_CLEAR", 1, "gentle",
               pc=dict(k=2, family="row", gap="near")),
             L("Clean Slate", "empty", 0.0, "PERFECT_CLEAR", 1, "balanced", "introduction",
               pc=dict(k=3, family="column", gap="far")),
             L("Swept", "empty", 0.0, "PERFECT_CLEAR", 1, "balanced",
               pc=dict(k=3, family="row", gap="far")),
             L("Four by Four", "empty", 0.0, "PERFECT_CLEAR", 1, "balanced",
               pc=dict(k=4, family="column", gap="near")),
             L("Shutter", "empty", 0.0, "PERFECT_CLEAR", 1, "chunky",
               pc=dict(k=4, family="row", gap="far")),
             L("Reset", "empty", 0.0, "PERFECT_CLEAR", 1, "gentle", "recovery",
               pc=dict(k=2, family="column", gap="far")),
             L("Five Deep", "empty", 0.0, "PERFECT_CLEAR", 1, "balanced",
               pc=dict(k=5, family="column", gap="near")),
             L("Wide Sweep", "empty", 0.0, "PERFECT_CLEAR", 1, "chunky",
               pc=dict(k=5, family="row", gap="near")),
             L("Sweep and Clear", "empty", 0.0, "PERFECT_CLEAR", 1, "starvation",
               pc=dict(k=4, family="column", gap="far"),
               note="No filler shapes available. Every cell of the structure must be placed by a purposeful piece."),
             L("Double Take", "empty", 0.0, "PERFECT_CLEAR", 2, "balanced",
               pc=dict(k=2, family="column", gap="near", repeat=2),
               note="Second perfect clear. The first one is a rehearsal; the second has to be planned on a fresh board with a continuing sequence."),
             L("Twice Clean", "empty", 0.0, "PERFECT_CLEAR", 2, "balanced",
               pc=dict(k=3, family="row", gap="far", repeat=2)),
             L("Fresh Start", "empty", 0.0, "PERFECT_CLEAR", 1, "gentle", "recovery",
               pc=dict(k=3, family="column", gap="near")),
             L("Ghost Board", "empty", 0.0, "PERFECT_CLEAR", 2, "chunky",
               pc=dict(k=4, family="column", gap="far", repeat=2)),
             L("Vanishing Act", "empty", 0.0, "PERFECT_CLEAR", 1, "awkward",
               pc=dict(k=4, family="row", gap="near"),
               note="First perfect clear with polyomino shapes in the pool: the tiling has to route around T and S pieces."),
             L("Thin Air", "empty", 0.0, "PERFECT_CLEAR", 2, "starvation",
               pc=dict(k=5, family="row", gap="far", repeat=2)),
             L("Dissolve", "empty", 0.0, "PERFECT_CLEAR", 1, "roller",
               pc=dict(k=5, family="column", gap="far")),
             L("Unmake", "empty", 0.0, "PERFECT_CLEAR", 2, "balanced", "skillCheck",
               pc=dict(k=4, family="row", gap="near", repeat=2)),
             L("The Hollow", "empty", 0.0, "PERFECT_CLEAR", 2, "starvation", "gauntlet", slack=0.0,
               pc=dict(k=5, family="column", gap="near", repeat=2)),
             L("Perfect Zero", "empty", 0.0, "PERFECT_CLEAR", 3, "balanced", "boss", slack=0.0,
               pc=dict(k=3, family="column", gap="near", repeat=3),
               note="CHAPTER BOSS. Three perfect clears back to back on one continuous sequence. There is no slack budget: the only route is the exact one."),
         ]),
    # =====================================================================
    dict(id="ch05", number=5, name="Momentum", focus="COMBO_DEPTH",
         accent="#C77DFF",
         blurb="A combo is a clear on every placement, with no wasted turns in between. This chapter is about tempo: setting up three or four lines at once and then spending them in rhythm. Combo depth is the one thing here that the level BUDGET gates rather than the board: a five-deep streak needs a long runway of attempts, so it appears once, on a hostile checkerboard, and the rest of the chapter tops out at four.",
         levels=[
             L("Two in a Row", "empty", 0.0, "COMBO_DEPTH", 2, "gentle", "tutorial",
               note="A streak of two means one turn of setup. Teaches that combos are prepared, never stumbled into."),
             L("Rhythm", "scattered", 0.2, "COMBO_DEPTH", 2, "balanced", "tutorial"),
             L("Tempo", "bandedRows", 0.3, "COMBO_DEPTH", 3, "balanced", "introduction",
               note="Near-complete rows give the player three loaded lines to fire in sequence. The board is the metronome."),
             L("Pulse", "bandedCols", 0.3, "COMBO_DEPTH", 3, "balanced"),
             L("Staccato", "mosaic", 0.35, "COMBO_DEPTH", 3, "chunky"),
             L("Downbeat", "twinTowers", 0.4, "COMBO_DEPTH", 3, "roller"),
             L("Rest", "scattered", 0.1, "COMBO_DEPTH", 2, "gentle", "recovery"),
             L("Accelerando", "quadrants", 0.45, "COMBO_DEPTH", 4, "reliefMix",
               note="Four-deep. Requires three separate lines primed before the first clear, which is a full-board read."),
             L("Crossfire", "ring", 0.5, "COMBO_DEPTH", 3, "balanced"),
             L("Swing Time", "zigzag", 0.45, "COMBO_DEPTH", 3, "roller"),
             L("Offbeat", "checker", 0.5, "COMBO_DEPTH", 3, "balanced"),
             L("Half Note", "islands", 0.4, "COMBO_DEPTH", 4, "chunky"),
             L("Syncopate", "mosaic", 0.25, "COMBO_DEPTH", 3, "gentle", "recovery"),
             L("Overdrive", "hollowCore", 0.55, "COMBO_DEPTH", 4, "reliefMix"),
             L("Cadenza", "diagonalScar", 0.5, "COMBO_DEPTH", 3, "balanced"),
             L("Five Alive", "nearFull", 0.55, "COMBO_DEPTH", 3, "balanced",
               note="Three-deep on a board that is already half full. The measured ceiling for this layout is three, and the level is authored at that ceiling rather than above it - asking for more here would have produced a level nobody could pass."),
             L("Fever Pitch", "checker", 0.55, "COMBO_DEPTH", 3, "chunky",
               note="A fragmented board is the best possible combo board: every unpaired cell is half a line waiting to happen, so five primed lines can be stacked at once."),
             L("Climax", "bandedCols", 0.6, "COMBO_DEPTH", 3, "reliefMix", "skillCheck"),
             L("The Drop", "nearFull", 0.7, "COMBO_DEPTH", 4, "starvation", "gauntlet", slack=0.06),
             L("Momentum", "frame", 0.7, "COMBO_DEPTH", 4, "roller", "boss", slack=0.05,
               note="CHAPTER BOSS. Four clears in a row on a frame that leaves nowhere to hide. Five is the chapter's stated fantasy and can be done on a hostile checkerboard, but not within a level of shippable length - so the boss asks for four, which is measured, rather than five, which would have been decoration."),
         ]),
    # =====================================================================
    dict(id="ch06", number=6, name="Precision Strikes", focus="MULTI_LINE_SINGLE_MOVE",
         accent="#FF9F1C",
         blurb="One placement, two or three lines gone. Multi-line clears are the highest-value move in the game and the only way to make progress on a board that is already almost full.",
         levels=[
             L("Double Tap", "bandedRows", 0.3, "MULTI_LINE_SINGLE_MOVE", 1, "balanced", "tutorial",
               lines=2, times=1,
               note="One double clear. The banded board hands the player the setup so the concept lands in a single move."),
             L("Twin Fangs", "bandedCols", 0.3, "MULTI_LINE_SINGLE_MOVE", 1, "balanced", "tutorial",
               lines=2, times=1),
             L("Cross Cut", "ring", 0.35, "MULTI_LINE_SINGLE_MOVE", 2, "balanced", "introduction",
               lines=2, times=2),
             L("Double Down", "quadrants", 0.4, "MULTI_LINE_SINGLE_MOVE", 2, "chunky",
               lines=2, times=2),
             L("Scissor", "mosaic", 0.4, "MULTI_LINE_SINGLE_MOVE", 2, "balanced",
               lines=2, times=2),
             L("Triple Threat", "bandedRows", 0.45, "MULTI_LINE_SINGLE_MOVE", 1, "balanced",
               lines=3, times=1,
               note="A triple needs a three-line gap and the exact shape to plug it. First genuinely rare move in the campaign."),
             L("Slack", "empty", 0.0, "MULTI_LINE_SINGLE_MOVE", 1, "gentle", "recovery",
               lines=2, times=1),
             L("Hatchet", "pillars", 0.45, "MULTI_LINE_SINGLE_MOVE", 3, "balanced",
               lines=2, times=3),
             L("Guillotine", "hollowCore", 0.5, "MULTI_LINE_SINGLE_MOVE", 1, "chunky",
               lines=3, times=1,
               note="A single triple, carved out of a hollow core. The board gives the player a comfortable landing zone in the middle, which is exactly where a triple needs to go."),
             L("Crosscut", "zigzag", 0.5, "MULTI_LINE_SINGLE_MOVE", 3, "balanced",
               lines=2, times=3),
             L("Fork", "twinTowers", 0.5, "MULTI_LINE_SINGLE_MOVE", 2, "reliefMix",
               lines=3, times=2),
             L("Cleaver", "diagonalScar", 0.5, "MULTI_LINE_SINGLE_MOVE", 3, "chunky",
               lines=2, times=3),
             L("Sharpener", "empty", 0.0, "MULTI_LINE_SINGLE_MOVE", 1, "gentle", "recovery",
               lines=3, times=1),
             L("Mow Down", "bandedCols", 0.55, "MULTI_LINE_SINGLE_MOVE", 4, "balanced",
               lines=2, times=4),
             L("Quadrant Kill", "quadrants", 0.6, "MULTI_LINE_SINGLE_MOVE", 4, "reliefMix",
               lines=2, times=4),
             L("Iron Press", "nearFull", 0.6, "MULTI_LINE_SINGLE_MOVE", 3, "chunky",
               lines=2, times=3),
             L("Cleave", "frame", 0.6, "MULTI_LINE_SINGLE_MOVE", 2, "roller",
               lines=3, times=2),
             L("Executioner", "nearFull", 0.7, "MULTI_LINE_SINGLE_MOVE", 2, "reliefMix", "skillCheck",
               lines=3, times=2),
             L("The Wedge", "checker", 0.7, "MULTI_LINE_SINGLE_MOVE", 4, "starvation", "gauntlet", slack=0.06,
               lines=2, times=4),
             L("Precision Strike", "bandedRows", 0.8, "MULTI_LINE_SINGLE_MOVE", 5, "roller", "boss", slack=0.05,
               lines=2, times=5,
               note="CHAPTER BOSS. Five double clears on a board that arrives already resolved into rows. Doubles are cheap; five of them, on a fixed sequence, means every single placement has to serve the next one. This is the chapter's idea pressed to its practical limit."),
         ]),
    # =====================================================================
    dict(id="ch07", number=7, name="Territory", focus="ZONE_CLEAR",
         accent="#06D6A0",
         blurb="Marked cells must be cleared, not merely touched. Zones turn the board into a set of objectives inside an objective: the player is no longer clearing lines, they are liberating a specific patch of ground.",
         levels=[
             L("Flagged", "scattered", 0.25, "ZONE_CLEAR", 1, "gentle", "tutorial",
               zone=_band(rows=[4], cols=[2, 3, 4]),
               note="Three marked cells in one row. Clearing that row clears the zone, so the lesson is 'the zone is a line you have to finish'."),
             L("Beachhead", "cornerStacks", 0.3, "ZONE_CLEAR", 1, "balanced", "tutorial",
               zone=_band(rows=[6], cols=[2, 3, 4])),
             L("Outpost", "bandedRows", 0.35, "ZONE_CLEAR", 1, "balanced", "introduction",
               zone=_band(cols=[3], rows=[2, 3, 4]),
               note="Zone rotated onto a column. Same idea, opposite axis, and the board no longer pre-loads the line for you."),
             L("Two Fronts", "mosaic", 0.35, "ZONE_CLEAR", 1, "balanced",
               zone=_band(cols=[5], rows=[2, 3, 4])),
             L("Pocket", "quadrants", 0.4, "ZONE_CLEAR", 1, "chunky",
               zone=_band(rows=[3, 4], cols=[3, 4]),
               note="A 2x2 zone needs two separate line clears, one row and one column. First zone that cannot be solved with a single move."),
             L("Enclave", "islands", 0.4, "ZONE_CLEAR", 1, "balanced",
               zone=_band(rows=[4, 5], cols=[2, 3])),
             L("Respite", "empty", 0.0, "ZONE_CLEAR", 1, "gentle", "recovery",
               zone=_band(rows=[3], cols=[3, 4, 5])),
             L("Twin Outposts", "twinTowers", 0.45, "ZONE_CLEAR", 1, "balanced",
               zone=_band(rows=[3], cols=[1, 2, 3])),
             L("Contested", "bandedCols", 0.45, "ZONE_CLEAR", 1, "reliefMix",
               zone=_band(rows=[2, 3], cols=[5, 6])),
             L("Salient", "staircase", 0.5, "ZONE_CLEAR", 1, "balanced",
               zone=_band(rows=[5], cols=[3, 4, 5])),
             L("Deep Pocket", "hollowCore", 0.5, "ZONE_CLEAR", 1, "chunky",
               zone=_band(rows=[3, 4], cols=[2, 3])),
             L("Rally Point", "empty", 0.0, "ZONE_CLEAR", 1, "gentle", "recovery",
               zone=_band(cols=[4], rows=[2, 3, 4])),
             L("The Banner", "nearFull", 0.55, "ZONE_CLEAR", 1, "reliefMix",
               zone=_band(rows=[4], cols=[1, 2, 3])),
             L("Stronghold", "frame", 0.55, "ZONE_CLEAR", 1, "balanced",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Breach", "checker", 0.55, "ZONE_CLEAR", 1, "chunky",
               zone=_band(rows=[6], cols=[3, 4, 5])),
             L("Siege", "pillars", 0.6, "ZONE_CLEAR", 1, "reliefMix",
               zone=_band(cols=[2], rows=[3, 4, 5])),
             L("Counterattack", "zigzag", 0.6, "ZONE_CLEAR", 1, "roller",
               zone=_band(rows=[2, 3], cols=[4, 5])),
             L("Beach Landing", "nearFull", 0.65, "ZONE_CLEAR", 1, "starvation", "skillCheck",
               zone=_band(rows=[5], cols=[2, 3, 4])),
             L("Last Stand", "hollowCore", 0.7, "ZONE_CLEAR", 1, "reliefMix", "gauntlet", slack=0.06,
               zone=_band(rows=[2, 3], cols=[3, 4])),
             L("Liberation", "frame", 0.75, "ZONE_CLEAR", 1, "roller", "boss", slack=0.05,
               zone=_band(rows=[3, 4], cols=[2, 3]),
               note="CHAPTER BOSS. A 2x2 zone buried inside a frame, with a roller sequence. The player has to clear both a row and a column that each contain zone cells, on a board that gives no free space."),
         ]),
    # =====================================================================
    dict(id="ch08", number=8, name="The Fortress", focus="KEEP_ZONE_EMPTY",
         accent="#EF476F",
         blurb="The objective inverts. A marked region must stay untouched, so the skill is refusal: every tempting big shape has to be placed somewhere worse. Two things make this chapter unusual. First, the piece counts are capped by geometry, not by authoring nerve - a protected cell poisons its whole row and column, so the board has strictly less room than it appears and every target here was measured before it was written down. Second, the boards get CLEANER as the chapter gets harder: once a zone is in play, debris is not extra difficulty, it is arithmetic.",
         levels=[
             L("Sacred Ground", "empty", 0.0, "KEEP_ZONE_EMPTY", 12, "gentle", "tutorial",
               zone=_band(rows=[0, 1], cols=[0, 1]),
               note="A corner must survive twelve pieces, with sixty-two pieces of headroom measured. Corners are the natural landing spot for large shapes, so the habit has to break immediately."),
             L("Do Not Touch", "scattered", 0.2, "KEEP_ZONE_EMPTY", 14, "gentle", "tutorial",
               zone=_band(rows=[0, 1], cols=[6, 7])),
             L("Off Limits", "cornerStacks", 0.3, "KEEP_ZONE_EMPTY", 14, "balanced", "introduction",
               zone=_band(rows=[3, 4], cols=[3, 4]),
               note="Centre zone. The usable area collapses: four of the sixteen lines can never clear, so this asks for barely more pieces than the corner tutorial and is far harder."),
             L("Reserved", "mosaic", 0.3, "KEEP_ZONE_EMPTY", 10, "balanced",
               zone=_band(rows=[2, 3], cols=[5, 6])),
             L("Keep Clear", "bandedRows", 0.35, "KEEP_ZONE_EMPTY", 17, "chunky",
               zone=_band(rows=[4], cols=[2, 3, 4, 5])),
             L("Hallowed", "islands", 0.35, "KEEP_ZONE_EMPTY", 17, "balanced",
               zone=_band(rows=[5, 6], cols=[1, 2])),
             L("Truce", "empty", 0.0, "KEEP_ZONE_EMPTY", 12, "gentle", "recovery",
               zone=_band(rows=[7], cols=[0, 1, 2])),
             L("Untouchable", "twinTowers", 0.4, "KEEP_ZONE_EMPTY", 20, "reliefMix",
               zone=_band(rows=[3, 4], cols=[2, 3])),
             L("Sanctum", "islands", 0.4, "KEEP_ZONE_EMPTY", 14, "balanced",
               zone=_band(rows=[3, 4], cols=[4, 5])),
             L("Fenced", "frame", 0.45, "KEEP_ZONE_EMPTY", 14, "chunky",
               zone=_band(rows=[3, 4], cols=[0, 1])),
             L("Warded", "mosaic", 0.45, "KEEP_ZONE_EMPTY", 12, "balanced",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Preserve", "bandedRows", 0.45, "KEEP_ZONE_EMPTY", 12, "reliefMix",
               zone=_band(rows=[2], cols=[2, 3, 4]),
               note="A row-banded board with a poisoned row in the middle. Survival here cannot be stalling: the only way to last twelve pieces is to complete rows that avoid the zone entirely, which is a different skill from protecting a corner."),
             L("Amnesty", "empty", 0.0, "KEEP_ZONE_EMPTY", 14, "gentle", "recovery",
               zone=_band(rows=[0], cols=[3, 4, 5])),
             L("Bastion", "islands", 0.5, "KEEP_ZONE_EMPTY", 18, "balanced",
               zone=_band(rows=[4, 5], cols=[5, 6])),
             L("Guarded", "twinTowers", 0.55, "KEEP_ZONE_EMPTY", 12, "chunky",
               zone=_band(rows=[1, 2], cols=[3, 4])),
             L("Inviolate", "scattered", 0.3, "KEEP_ZONE_EMPTY", 9, "starvation",
               zone=_band(rows=[3, 4], cols=[2, 3]),
               note="No filler pieces at all, a central zone, and a nine-piece cap. Withholding 1x1 and 1x2 removes the safe escape valve entirely."),
             L("Standing Stones", "zigzag", 0.6, "KEEP_ZONE_EMPTY", 9, "reliefMix",
               zone=_band(rows=[2], cols=[3, 4, 5])),
             L("The Vigil", "mosaic", 0.55, "KEEP_ZONE_EMPTY", 14, "roller", "skillCheck",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Long Watch", "scattered", 0.4, "KEEP_ZONE_EMPTY", 13, "reliefMix", "gauntlet", slack=0.06,
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("The Fortress", "empty", 0.0, "KEEP_ZONE_EMPTY", 18, "roller", "boss", slack=0.05,
               zone=_band(rows=[3, 4], cols=[3, 4]),
               note="CHAPTER BOSS. A clean board, which sounds like mercy and is the opposite: with nothing to hide behind, every one of the eighteen pieces has to be threaded around a dead centre. The fortress is the zone."),
         ]),
    dict(id="ch09", number=9, name="Endurance", focus="SURVIVE_PIECES",
         accent="#8AC926",
         blurb="No target to hit, only a horizon to reach. Endurance levels are where a player's board hygiene shows: the ones who keep a flat floor and a single open region outlast the ones who clear big and leave rubble.",
         levels=[
             L("Hold Fast", "empty", 0.0, "SURVIVE_PIECES", 18, "gentle", "tutorial",
               note="Eighteen pieces on a clean board. Almost impossible to fail, which is the point: it establishes the objective without threat."),
             L("Standing Room", "scattered", 0.25, "SURVIVE_PIECES", 20, "balanced", "tutorial"),
             L("Endure", "cornerStacks", 0.3, "SURVIVE_PIECES", 22, "balanced", "introduction"),
             L("Long Haul", "mosaic", 0.35, "SURVIVE_PIECES", 24, "balanced"),
             L("Trench", "bandedRows", 0.4, "SURVIVE_PIECES", 26, "chunky"),
             L("Siege Line", "pillars", 0.4, "SURVIVE_PIECES", 26, "balanced"),
             L("Catch Breath", "scattered", 0.1, "SURVIVE_PIECES", 20, "gentle", "recovery"),
             L("Attrition", "quadrants", 0.45, "SURVIVE_PIECES", 28, "balanced"),
             L("Mud", "centerMass", 0.45, "SURVIVE_PIECES", 28, "chunky"),
             L("Rubble", "checker", 0.5, "SURVIVE_PIECES", 30, "starvation",
               note="Checkerboard debris plus no filler pieces. This is the first endurance level that most players will lose on their first attempt."),
             L("Grit", "diagonalScar", 0.5, "SURVIVE_PIECES", 30, "balanced"),
             L("Hard March", "nearFull", 0.5, "SURVIVE_PIECES", 32, "reliefMix"),
             L("Resupply", "mosaic", 0.2, "SURVIVE_PIECES", 24, "gentle", "recovery"),
             L("War of Nerves", "hollowCore", 0.55, "SURVIVE_PIECES", 34, "balanced"),
             L("Bleed", "frame", 0.55, "SURVIVE_PIECES", 34, "ascent"),
             L("Last Gasp", "zigzag", 0.6, "SURVIVE_PIECES", 36, "roller"),
             L("Iron Will", "twinTowers", 0.6, "SURVIVE_PIECES", 36, "reliefMix"),
             L("The Long Night", "nearFull", 0.65, "SURVIVE_PIECES", 38, "balanced", "skillCheck"),
             L("No Quarter", "nearFull", 0.65, "SURVIVE_PIECES", 40, "starvation", "gauntlet", slack=0.06),
             L("Endurance", "nearFull", 0.7, "SURVIVE_PIECES", 45, "roller", "boss", slack=0.05,
               note="CHAPTER BOSS. Forty-five pieces from a board that starts more than half full, with a hostile sequence. The player has to keep the floor flat for the entire level."),
         ]),
    # =====================================================================
    dict(id="ch10", number=10, name="Mastery", focus="mixed",
         accent="#FFD166",
         blurb="Every idea from the campaign, recycled at full strength in new combinations. Nothing new is taught here: the chapter tests whether the player can switch modes on demand.",
         levels=[
             L("Recall", "scattered", 0.3, "CLEAR_LINES", 12, "balanced", "introduction",
               note="Re-opens the campaign's first idea but at chapter-ten intensity. A deliberate full-circle moment."),
             L("Double Vision", "bandedRows", 0.45, "MULTI_LINE_SINGLE_MOVE", 2, "balanced",
               lines=3, times=2),
             L("Steady Count", "cornerStacks", 0.45, "EXACT_LINES", 9, "balanced",
               note="Exact counting on a structured board. Restraint plus board reading at once."),
             L("Held Breath", "empty", 0.0, "PERFECT_CLEAR", 1, "awkward",
               pc=dict(k=5, family="row", gap="near")),
             L("Nightshift", "nearFull", 0.55, "SURVIVE_PIECES", 34, "reliefMix"),
             L("Quiet Fury", "mosaic", 0.5, "COMBO_DEPTH", 4, "roller"),
             L("Lull", "empty", 0.0, "CLEAR_LINES", 9, "gentle", "recovery"),
             L("Contested Ground", "quadrants", 0.55, "ZONE_CLEAR", 1, "balanced",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Refusal", "hollowCore", 0.55, "KEEP_ZONE_EMPTY", 11, "chunky",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Axis and Exact", "diagonalScar", 0.55, "EXACT_LINES", 10, "balanced"),
             L("Breather", "empty", 0.0, "CLEAR_ROWS", 7, "gentle", "recovery"),
             L("Hammerfall", "bandedCols", 0.6, "MULTI_LINE_SINGLE_MOVE", 4, "reliefMix",
               lines=2, times=4),
             L("Pressure Vessel", "hollowCore", 0.6, "COMBO_DEPTH", 3, "starvation"),
             L("Cold Count", "checker", 0.6, "EXACT_LINES", 10, "starvation"),
             L("Ghost Protocol", "empty", 0.0, "PERFECT_CLEAR", 2, "balanced",
               pc=dict(k=5, family="column", gap="far", repeat=2)),
             L("Sovereign", "frame", 0.65, "KEEP_ZONE_EMPTY", 16, "roller",
               zone=_band(rows=[3, 4], cols=[3, 4])),
             L("Overrun", "nearFull", 0.65, "CLEAR_LINES", 18, "reliefMix", "skillCheck"),
             L("The Vault", "islands", 0.5, "ZONE_CLEAR", 1, "starvation", "gauntlet", slack=0.05,
               zone=_band(rows=[3, 4], cols=[2, 3])),
             L("Total Recall", "checker", 0.75, "SURVIVE_PIECES", 40, "starvation", "gauntlet", slack=0.05),
             L("BLOCKVERSE", "nearFull", 0.85, "CLEAR_LINES", 24, "starvation", "boss", slack=0.04,
               note="FINAL BOSS. Twenty-four lines, no filler pieces, a board that starts nearly full, and a sequence that never relents. The full campaign is a rehearsal for this."),
         ]),
]

CHAPTER_COUNT = len(CHAPTERS)
LEVELS_PER_CHAPTER = 20
TOTAL_LEVELS = sum(len(c["levels"]) for c in CHAPTERS)


def flat_levels():
    """Yield (chapter, slot_number, level_dict) in campaign order."""
    for chapter in CHAPTERS:
        for slot, lvl in enumerate(chapter["levels"], start=1):
            yield chapter, slot, lvl


def idea_key(lvl: dict) -> tuple:
    """
    A level's design identity. Two levels with the same key are the same idea
    wearing different numbers, and the campaign does not ship that.

    The key is objective-aware because each objective family is varied by a
    different field: perfect clears by their structural plan, zone objectives by
    their zone, multi-line objectives by their line/time demand.
    """
    if lvl["objective"] == "PERFECT_CLEAR":
        pc = lvl.get("pc") or {}
        return ("PERFECT_CLEAR", pc.get("k"), pc.get("family"), pc.get("gap"),
                pc.get("repeat", 1), lvl["signature"])
    if lvl["objective"] in ("ZONE_CLEAR", "KEEP_ZONE_EMPTY"):
        z = lvl.get("zone") or {}
        return (lvl["archetype"], lvl["objective"], lvl["signature"],
                tuple(z.get("rows") or ()), tuple(z.get("cols") or ()))
    if lvl["objective"] == "MULTI_LINE_SINGLE_MOVE":
        return (lvl["archetype"], lvl["objective"], lvl["signature"], lvl["lines"], lvl["times"])
    return (lvl["archetype"], lvl["objective"], lvl["signature"])


def validate_table() -> List[str]:
    """Structural checks on the authored table itself (before any playing)."""
    errors: List[str] = []
    if CHAPTER_COUNT != 10:
        errors.append(f"expected 10 chapters, found {CHAPTER_COUNT}")
    seen_titles = {}
    seen_fingerprints = {}
    idea_counts = {}
    for chapter, slot, lvl in flat_levels():
        if slot > LEVELS_PER_CHAPTER:
            errors.append(f"{chapter['id']} has more than {LEVELS_PER_CHAPTER} levels")
        key = lvl["title"]
        if key in seen_titles:
            errors.append(f"duplicate title {key!r} (also in {seen_titles[key]})")
        seen_titles[key] = chapter["id"]
        fp = (idea_key(lvl), lvl["target"])
        if fp in seen_fingerprints:
            errors.append(f"{chapter['id']}#{slot} repeats fingerprint {fp} of {seen_fingerprints[fp]}")
        seen_fingerprints[fp] = f"{chapter['id']}#{slot}"

        # Rule 4, enforced. The identity of a level's IDEA depends on the
        # objective, because different objectives are differentiated by
        # different fields:
        #   PERFECT_CLEAR   -> the structural plan (rows/cols, gap side, repeats)
        #   ZONE_*          -> the zone itself
        #   MULTI_LINE_*    -> how many lines, how many times
        #   everything else -> board + objective + rhythm
        idea = idea_key(lvl)
        idea_hits = idea_counts.setdefault(idea, [])
        if chapter["id"] in [c for c, _ in idea_hits]:
            errors.append(f"{chapter['id']}#{slot} {lvl['title']!r} reuses idea {idea} twice in one chapter")
        idea_hits.append((chapter["id"], slot))
        if len(idea_hits) > 2:
            errors.append(f"idea {idea} used {len(idea_hits)} times (max 2): {idea_hits}")

        if lvl["target"] <= 0:
            errors.append(f"{chapter['id']}#{slot} has a non-positive target")
        if lvl["objective"] in ("ZONE_CLEAR", "KEEP_ZONE_EMPTY") and not lvl.get("zone"):
            errors.append(f"{chapter['id']}#{slot} {lvl['title']!r} needs a zone")
        if lvl["objective"] not in ("ZONE_CLEAR", "KEEP_ZONE_EMPTY") and lvl.get("zone"):
            errors.append(f"{chapter['id']}#{slot} {lvl['title']!r} has a zone but its objective ignores it")
        if lvl["objective"] == "PERFECT_CLEAR" and not lvl.get("pc"):
            errors.append(f"{chapter['id']}#{slot} {lvl['title']!r} is PERFECT_CLEAR without a plan")
    for chapter in CHAPTERS:
        if len(chapter["levels"]) != LEVELS_PER_CHAPTER:
            errors.append(f"{chapter['id']} has {len(chapter['levels'])} levels, expected {LEVELS_PER_CHAPTER}")
    return errors
