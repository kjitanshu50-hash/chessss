# 07 — Expanding to 1,000–2,000 Levels

The brief asked for a campaign that can grow to 1,000–2,000 levels. This document
is about the *capacity* of the system, not a promise that 2,000 levels exist.

Short version: the design table, not the JSON files, is the source of truth.
Scaling means writing more table rows, not more levels.

## Where the content comes from

```
tools/bvlib/specs.py       ← 200 authored rows: the actual creative work
        │
        ├── archetypes.py   21 board-shape generators  → board
        ├── sequences.py     9 tray signatures         → piece stream
        ├── objectives.py   10 objective types         → goal + rules
        └── generate.py     solver + verification      → proof + stars
                             │
                             ▼
                    data/levels/*.json (generated artefacts)
```

A "level" in this system is a row like:

```python
L("Precision Strike", "bandedRows", 0.8, "MULTI_LINE_SINGLE_MOVE", 5,
  "roller", "boss", lines=2, times=5,
  intent="CHAPTER BOSS. Five double clears on a board that arrives already resolved into rows.")
```

Six fields of creative intent; everything else — the board, the exact piece order,
the star thresholds, the difficulty score, the witness — is computed and proved.

That is what makes 2,000 levels feasible: **a designer writes intent, the machine
supplies the level.**

## The idea space, measured

| Dimension | Choices | Notes |
|---|---|---|
| Archetype | 21 | board shape: open, scattered, banded, mosaic, nearFull, checker, fluted, staircase, islands… |
| Intensity | ~0.2 – 0.8 | hostility within an archetype |
| Objective | 10 shipped | each with its own target range |
| Signature | 9 | tray personality: gentle, chunky, awkward, roller, starvation, reliefMix… |
| Piece set | 2 | premium (16 pieces), blitzCore (rectangles) |
| Zone | per level | position and size for the zone objectives |

The **idea key** the anti-repetition check uses is
`(archetype, objective, target)` — intensity, signature and zone are free
variation on top of it. That is roughly:

- `CLEAR_LINES`: 21 × 28 targets ≈ 588 combinations
- 10 objective types, weighted → **well over 2,000 distinct keys**

So 2,000 levels is inside the space. The binding constraint is not combinations,
it is **distinctiveness**: two levels with the same archetype and objective but
different intensity read as the same level to a player, even with different titles.

### The rules that keep 2,000 levels from feeling like 20

1. **No duplicate `(archetype, objective, target)`** — hard error at build time.
2. **Same idea at most twice campaign-wide, once per chapter** — the rule that
   matters. It forces a designer to reach for a new archetype instead of reusing a
   good one.
3. **Unique titles** — enforced across the whole table.
4. **One new mechanic idea per chapter** — structurally limits how fast you can
   spend your vocabulary.

At 2,000 levels you would have 100 chapters of 20. Chapter 1–10 consume the ten
objective families once each. Chapters 11+ must therefore be *combinations* — and
that is correct: chapter 11 might be "clear rows while protecting a zone", chapter
12 "exact counts under starvation trays". The objective types multiply; they do
not run out.

## The pipeline cost

| Operation | Wall time (200 levels) | Scales as |
|---|---|---|
| full build + verify | ~115 s | linear in levels (solver-bound) |
| test suite | ~0.7 s | linear |
| schema validation | ~1 s | linear |

2,000 levels ≈ **20 minutes** for a full rebuild on one core. That is fine for a
nightly job and too slow for a tight edit loop, which is why the CLI has `--only`:

```bash
python3 tools/build_campaign.py --only ch07        # rebuild one chapter
python3 tools/build_campaign.py --only ch07 --report
```

The `--only` path is exactly how this campaign was tuned: change a spec row,
rebuild that chapter in ~8 seconds, read the difficulty table, iterate.

## What does not scale, and must change

These are honest gaps, not features:

1. **The design table is a Python file.** 2,000 rows of Python is a bad authoring
   surface. Migrate `specs.py` to a data file (CSV or JSON) with a schema, and keep
   `specs.py` as the loader. The row shape is already flat enough to move.
2. **Chapter theming is hand-written.** Each chapter has a `blurb` and a colour.
   At 100 chapters this needs a system (a theme vocabulary, not prose per chapter).
3. **No automated distinctiveness metric.** Anti-repetition is a key match. Two
   levels can pass the key check and still play identically because their boards
   happen to realise similarly. A real 2,000-level pipeline wants a similarity
   measure over the *realised* board + piece stream, not just the design key.
4. **The solver is the bottleneck.** It is a heuristic search, not a proof of
   optimality. At 2,000 levels, a slightly better solver buys back more time than
   faster I/O. It is also the thing that decides whether a level is shippable at
   all: every "unmeetable minimum" failure in the build log is the solver saying
   "this design cannot be played as asked".
5. **Human playtesting replaces nothing.** A solver proves solvability and gives
   a fair 3★ band. It cannot tell you a level is boring.

## Recommended path to 400

Before 2,000, get to 400 — it is the cheapest step and it will expose every
scaling problem:

1. Move `specs.py` rows into `data/specs/chapters.json` (one file per chapter).
2. Add chapters 11–20 as **combination** chapters: a primary objective plus a
   secondary constraint (e.g. `CLEAR_ROWS` with a protected zone, `EXACT_LINES`
   with a starvation tray).
3. Add a `similarity` report: for every pair of levels in a chapter, how alike are
   their realised boards? Flag pairs above a threshold for a designer, do not fail
   the build.
4. Playtest 40 levels — one per chapter pair — and record which ones players quit.
   Feed that back into the difficulty weights; that is the first evidence the model
   has ever had.

Estimate: chapters 11–20 are ~2 days of spec authoring plus tuning, since the
machinery already exists and each chapter is ~8 s to rebuild and inspect.

## Adding a new objective type (the expensive one)

Adding an objective is the largest unit of work, so here is the checklist:

1. `objectives.py` — add to `OBJECTIVE_CATALOGUE` with `implemented: True`,
   `mechanics`, `target_range`, `blurb`.
2. `objectives.py` — add `Progress` fields (if new state) and update
   `apply_placement`, `is_complete`, `is_failed`.
3. `difficulty.py` — add a `DEMAND_CAP` and a `PRECISION` value.
4. `play.py` — add to `HARD_OBJECTIVES` if the solver needs a special strategy
   (it does for anything that is not a simple count).
5. `generate.py` — add to `CEILINGED_OBJECTIVES` if the objective's target has a
   measurable ceiling on a given board (combo, multi-line, perfect, zone all do).
6. `schemas/level.schema.json` — add to the `objective.type` enum and any
   conditionals.
7. `specs.py` — author the first 20 levels.
8. `tests/` — add a completion test, and a "not solvable in one move" test if the
   objective is completable by a single placement.

Steps 2 and 4 are where the real risk is: a solver that cannot find solutions for
a new objective will silently clamp every level to nothing.

## Non-negotiable rules if you scale this

- **Never ship a level without a replayed witness.** At 200 levels a broken level
  is embarrassing; at 2,000 it is a support queue.
- **Never author a target above a measured ceiling.** The clamp exists to catch
  this; treat every clamp warning as a bug in the spec, not as a normal event.
- **Never let the star tiers collapse.** The build warns when tiers are not
  strictly nested — that warning means the level's three awards are the same
  award.
- **Keep `data/` generated.** If someone hand-edits a shipped level, the next
  build silently overwrites it. Change `specs.py`, or change nothing.
