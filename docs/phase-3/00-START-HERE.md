# Phase 3 — Start Here

## What exists

A complete, shippable 200-level Adventure Mode campaign: 10 chapters × 20
levels, every level authored from a design table and then *proved* by a solver
that played it.

```
Built 200/200 levels in 114.6s, 0 failed, 0 clamped targets
61/61 tests passing          401/401 data files schema-valid
3,642 verified placements    mean solution 18.2 pieces, max 48
```

| Deliverable | Location |
|---|---|
| The levels | `data/levels/ch01..ch10/level-01..20.json` |
| Their proofs | `data/solutions/` |
| Campaign index | `data/campaign.json` |
| Client lookup tables | `registry/` |
| The format | `schemas/` |
| The builder | `tools/build_campaign.py` + `tools/bvlib/` |
| The police | `tests/` (61 tests) |
| The reasoning | this folder |

## Verify it yourself in three commands

```bash
python3 -m unittest discover -s tests -v     # ~1 second
python3 tools/build_campaign.py --only ch07   # rebuild one chapter
python3 tools/build_campaign.py --report      # rebuild all + write reports
```

There are no dependencies. Python 3.9+ standard library only. (A `jsonschema`
check is optional and lives outside the repo tooling — see `tools/validate.py`.)

## The one idea that makes this campaign trustworthy

**No level ships without a replayed solution.**

The generator does not hope a level is solvable. It plays every level with a
searching solver, keeps the winning move list, replays it against the published
JSON, and derives the 3-star threshold from that exact run. If a witness fails
to reproduce, the level is not written. This is stronger than hand-authoring,
because a human author's "I think this works" is replaced by 3,642 recorded
placements that a test replays on every commit.

Consequences you can rely on:

- Every level's 3-star rating has been achieved at least once, by the builder.
- Every level's star tiers are strictly nested (failing 2★ is implied by failing 1★,
  and no tier is unreachable).
- Every level's `maxPieces` cap is reachable within its dealt tray.
- Every level's objective target is at or below what its own board was measured
  to deliver — the builder refuses to publish a fantasy target.

## What Phase 3 needs from Phase 1

Exactly three engine capabilities, all small. Full contract in
[01-mechanics-contract.md](01-mechanics-contract.md).

| Capability | Levels needing it | What it is |
|---|---|---|
| `p3.deterministicSequence` | all 200 | the tray is a fixed list, not random |
| `p3.boardPrefill` | 159 | levels start with blocks already on the board |
| `p3.comboTracking` | 22 | count "2+ lines cleared in one placement" events |

If Phase 1 can do placement, line clears and game over on an 8×8 grid — which
the brief says it can — then these three are the entire gap.

## The honest caveats

Read [03-difficulty-model.md](03-difficulty-model.md) § "Limits of the model"
and [08-open-questions.md](08-open-questions.md) before planning against this.

1. **The schema is a straw man.** No Level Engine schema existed to conform to,
   so this repo defines one, marked as invented, with an adapter path.
2. **The difficulty score is a heuristic**, calibrated on this campaign. It
   ranks levels plausibly and drives a sane curve; it is not a psychometric
   instrument.
3. **Two bosses are not their chapter's hardest level.** Measured boss rank
   within chapter: 1st, 5th, 2nd, 1st, 2nd, 7th, 1st, 2nd, 1st, 4th. The levels
   above them are gauntlets and skill checks, which are *meant* to spike harder
   than the mandatory finale — but ch02 and ch06 are weaker finales than they
   should be. Tracked in [08-open-questions.md](08-open-questions.md).
4. **Combo depth is budget-gated.** COMBO_DEPTH levels top out at 3–4 in any
   shippable length. The docs say why rather than pretending 6-deep levels exist.
