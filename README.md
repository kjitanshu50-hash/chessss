# BLOCKVERSE — Phase 3: Level Design

**This repository contains the complete 200-level Adventure Mode campaign for
BLOCKVERSE, plus the tooling that built it and the tests that prove it.**

Every level ships with a replayed, verified solution. Nothing in this repo is a
mock-up: the numbers quoted in the docs are regenerated from the JSON by the
tooling in this repo.

```
200 levels · 10 chapters · 600 stars · 3,642 verified placements
levels built and replayed:  200 / 200   (0 failures, 0 clamped targets)
tests:                      61 / 61 passing (stdlib only, no dependencies)
schema validation:          401 / 401 files valid
build time:                 ~2 minutes from a clean checkout
```

## Read this first

| Document | Why you'd open it |
|---|---|
| [docs/phase-3/00-START-HERE.md](docs/phase-3/00-START-HERE.md) | Orientation, status, how to verify, what to hand to Phase 1 |
| [docs/phase-3/01-mechanics-contract.md](docs/phase-3/01-mechanics-contract.md) | What the levels require from the engine — three capabilities, nothing more |
| [docs/phase-3/02-level-schema.md](docs/phase-3/02-level-schema.md) | The level format, field by field, with engine implementation notes |
| [docs/phase-3/03-difficulty-model.md](docs/phase-3/03-difficulty-model.md) | How difficulty is scored, and where the model is honest about its limits |
| [docs/phase-3/04-campaign-map.md](docs/phase-3/04-campaign-map.md) | All 200 levels: chapter themes, objectives, progression curve |
| [docs/phase-3/05-objective-catalogue.md](docs/phase-3/05-objective-catalogue.md) | The 10 shipped objective types and the 4 reserved ones |
| [docs/phase-3/06-stars-and-fairness.md](docs/phase-3/06-stars-and-fairness.md) | Star thresholds, the witness rule, and the fairness guarantee |
| [docs/phase-3/07-expansion-to-2000.md](docs/phase-3/07-expansion-to-2000.md) | How to scale from 200 to 1,000–2,000 levels |
| [docs/phase-3/08-open-questions.md](docs/phase-3/08-open-questions.md) | Assumptions Phase 1 must confirm or overrule |
| [docs/phase-3/09-arena-prompts.md](docs/phase-3/09-arena-prompts.md) | Ready-to-paste Arena prompts and the test cases behind them |

## Quick verification

```bash
# 1. Unit + integration tests (Python 3.9+, no third-party packages)
python3 -m unittest discover -s tests -v

# 2. Rebuild the whole campaign from the design table (deterministic)
python3 tools/build_campaign.py

# 3. Rebuild one chapter and print the difficulty report
python3 tools/build_campaign.py --only ch07 --report

# 4. One-command CI gate (adds schema validation when jsonschema is installed)
python3 tools/validate.py
```

If the tests pass, the campaign is internally consistent: every level is
solvable, every witness replays, every star threshold is achievable, and no two
levels are the same level wearing a different title.

## Repository layout

```
data/
  levels/chNN/level-NN.json         200 authored levels (the product)
  solutions/chNN-lNN.solution.json  200 machine-verified witness solutions
  campaign.json                     chapter index, progression, unlock rules
  reports/                          difficulty.csv + campaign-report.md
registry/                           flat lookup tables for the game client
schemas/                            JSON Schema (draft-07) for level/solution/campaign
tools/
  build_campaign.py                 CLI: build, verify, report
  validate.py                       CI gate: test suite + schema validation
  bvlib/                            the design engine (pure stdlib)
    pieces.py      16-piece registry, piece sets
    grid.py        board arithmetic, line clears, threat analysis
    objectives.py  10 objective types, progress and completion rules
    archetypes.py  board-shape generators (21 archetypes)
    sequences.py   tray-ordering signatures (9 signatures)
    play.py        the solver: candidate generation, search, witness trimming
    difficulty.py  9-component difficulty score
    specs.py       the 200-level design table (the authored content)
    generate.py    assembly, self-verification, clamps, star thresholds
    report.py      human-readable campaign report
tests/                              61 tests that police the shipped data
docs/phase-3/                       design documentation (this folder explains)
```

## Important context

- **The level schema in `schemas/` is a straw man.** The existing Level Engine
  did not have a documented schema when this was built, so this repo defines one
  and marks every field that is an invention rather than an observation. Phase 1
  should adopt it, adapt it, or reject it — see
  [02-level-schema.md](docs/phase-3/02-level-schema.md) and
  [08-open-questions.md](docs/phase-3/08-open-questions.md).
- **Only classic mechanics are used.** Placement, line clears, game over. No
  special blocks, no obstacles, no power-ups, no timers. Three engine
  capabilities are *requested* (deterministic tray, board prefill, combo
  tracking) and all are small — see
  [01-mechanics-contract.md](docs/phase-3/01-mechanics-contract.md).
- **Level data is separate from gameplay code.** Nothing here imports game code,
  and nothing here needs to be compiled into the game. `data/` and `registry/`
  are loadable assets.
