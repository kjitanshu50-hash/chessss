# 03 — The Difficulty Model

## Why a formula at all

"Levels 1–20 get harder" is an opinion, and opinions do not survive contact with
200 levels. So difficulty is computed from measurable properties of the level and
published in every file:

```json
"difficulty": {
  "score": 58.3, "band": "expert",
  "components": { "fill": 0.281, "fragment": 0.0, "unplace": 0.0, "demand": 1.0,
                  "sequence": 0.611, "tight": 0.714, "precision": 0.7,
                  "zone": 0.0, "length": 0.889 }
}
```

The score is 0–100. Publishing the components matters more than the score: when
a level feels wrong, the components say *which* lever is wrong.

## The components

| Component | Weight | Measures | Levers |
|---|---|---|---|
| `fill` | 0.13 | fraction of the board already occupied | archetype intensity |
| `fragment` | 0.09 | how shattered the free space is (empty but unplayable) | archetype choice |
| `unplace` | 0.08 | free cells no shape in the set can touch | archetype + piece set |
| `demand` | 0.21 | objective target relative to that objective's practical maximum | target |
| `sequence` | 0.18 | mean awkwardness of the shapes actually dealt | tray signature |
| `tight` | 0.15 | how little room for error the ask leaves | target vs budget |
| `precision` | 0.12 | how badly a near-miss is punished | objective type |
| `length` | 0.04 | how long a plan must hold together | target |

Weights sum to 1.0. `demand` and `sequence` dominate on purpose: in a classic
block puzzle, *what you are asked to do* and *what you are given to do it with*
decide the difficulty far more than how full the board looks.

`zone` is reported for transparency but carries no weight of its own — it enters
the score through `demand` for the two zone objectives, because a zone's cost is
a property of the ask, not a separate burden.

### `demand` is authored intensity, not a guess

For each objective type there is a target value that counts as maximum effort:

| Objective | Demand cap | Meaning |
|---|---|---|
| `CLEAR_LINES` | 30 | 30 lines is a whole board's worth of clearing |
| `EXACT_LINES` | 16 | exact counting gets brutal past ~16 |
| `PERFECT_CLEAR` | 3 | three empty-board finishes |
| `COMBO_DEPTH` | 5 | depth 5 is beyond practical reach (see below) |
| `MULTI_LINE_SINGLE_MOVE` | 4 | four multi-clears, not five |
| `SURVIVE_PIECES` | 45 | 45 pieces is most of a session |
| `KEEP_ZONE_EMPTY` | 30 | 30 pieces of perfect restraint |
| `CLEAR_ROWS` / `CLEAR_COLS` | 18 | axis clears are rarer than lines |
| `ZONE_CLEAR` | 1 | always one zone; real demand is zone severity |

`ZONE_CLEAR` and `KEEP_ZONE_EMPTY` substitute zone severity for the flat target
ratio, otherwise every zone level would score identically.

### Zone severity

```python
severity = min(1.0, 0.55 * (poisoned_rows + poisoned_cols) / 8
                    + 0.45 * centrality)
centrality = mean(1 - max(|r-3.5|, |c-3.5|) / 3.5)
```

A zone cell poisons its whole row and column: neither can ever clear. A corner
zone is cheap (the player was not building there anyway); a central zone cuts the
board in half. This is why chapter 8 can harden without getting longer.

## `tight` — the component that had to be fixed twice

`tight` answers "how little room for error is there?"

- For line objectives: best known solution ÷ hard budget.
- For ceilinged objectives (combo, multi-line, perfect clear, zone): the best
  solution *is* the target, so that ratio is always 1.0 and carries no
  information. The honest measure is **target ÷ measured capacity** — how close
  the ask sits to the most that board was shown to deliver.

The first version did not do this, so every combo level scored as maximally tight
regardless of its real ask. That is why `compute()` takes a `capacity` argument
and prefers it when non-zero.

## The measured curve

Chapter means (final build):

```
 ch1:34  ch2:40  ch3:48  ch4:45  ch5:51  ch6:49  ch7:48  ch8:41  ch9:49  ch10:51
```

Within-chapter progression, mean of the first five slots vs the last five:

| Chapter | First 5 | Last 5 | |
|---|---|---|---|
| 1 First Light | 26.6 | 44.3 | UP |
| 2 Axis Discipline | 30.5 | 49.6 | UP |
| 3 Measured Hand | 38.3 | 59.1 | UP |
| 4 Clean Sweep | 40.3 | 51.1 | UP |
| 5 Momentum | 41.8 | 61.3 | UP |
| 6 Precision Strikes | 40.0 | 63.3 | UP |
| 7 Territory | 44.2 | 53.9 | UP |
| 8 The Fortress | 39.2 | 44.7 | UP |
| 9 Endurance | 38.1 | 60.6 | UP |
| 10 Mastery | 48.6 | 57.5 | UP |

Band distribution: `easy 20 · moderate 77 · hard 71 · expert 31 · brutal 1`.

Two deliberate non-monotonicities:

- **Chapter 4 dips below chapter 3** (45 vs 48). Chapter 3 (EXACT_LINES) is
  mentally punishing; chapter 4 (PERFECT_CLEAR) is a *relief* chapter that trades
  precision for spatial planning. A curve that only ever rises is a curve nobody
  notices.
- **Chapter 8 stays flat and low** (41). It protects a zone, so the board has to
  get *cleaner* as the level hardens — see chapter 8's doctrine in
  [04-campaign-map.md](04-campaign-map.md).

## Limits of the model — read before trusting it

1. **It is calibration, not truth.** The weights were tuned to make a 200-level
   curve that reads correctly. They are not derived from player data, because
   there is no player data yet.
2. **It measures the board and the ask, not the player.** Two players of
   different skill will disagree with the ordering, and that is fine.
3. **`length` is deliberately under-weighted.** Long levels feel harder than they
   are; over-weighting it produced campaigns that were simply tiring.
4. **`brutal` is nearly empty (1 level) by design.** A campaign where a tenth of
   the levels are "brutal" has miscalibrated its top band, not created a hard game.
5. **The score cannot see fun.** It cannot tell a clever 40 from a tedious 40.
   That is what `design.intent` and playtesting are for.

### Recalibrating

```bash
python3 tools/build_campaign.py --report   # writes data/reports/
```

`data/reports/difficulty.csv` has one row per level with every component. To
re-tune, move a weight in `tools/bvlib/difficulty.py`, rebuild, and read the
chapter table. Do not hand-edit scores in the JSON — they will be overwritten and
the report would lie.
