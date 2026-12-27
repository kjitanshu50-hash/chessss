# 06 — Stars and Fairness

Three stars per level, 600 in the campaign. A star system is either a fair
challenge ladder or a lottery, and the difference is entirely in how the
thresholds are derived.

## The rule

**Every star threshold is derived from a solution that was actually played.**

There are no authored thresholds in this campaign. The generator:

1. searches for the best solution it can find for the level;
2. replays that solution against the published JSON;
3. derives 3★ from that run; 2★ and 1★ from 3★;
4. also keeps a deliberately *worse* witness, and confirms it earns exactly 1★.

Step 4 is the part that makes the system fair. It proves the band is not
decorative: a real, replayable, worse-than-optimal play earns the lowest award and
not zero.

## The two star models

### `piecesUsed` — 156 levels, direction `lowerIsBetter`

```python
three = best
two   = three + max(1, round(0.10 * three))
one   = three + max(3, round(0.30 * three))
maxPieces = one          # the budget IS the 1-star threshold
```

| Tier | Threshold | Meaning |
|---|---|---|
| 3★ | `best` | the best run the solver found |
| 2★ | `best + max(1, 10%)` | a good run |
| 1★ | `best + max(3, 30%)` | a completed run — and also the piece budget |

The 1★ threshold is not capped by the budget; **the budget is defined as the 1★
threshold**. That is what makes `tiers[0].threshold == limits.maxPieces` true on
all 156 levels (tested), and what makes "spending your whole budget" mean exactly
"one star, barely".

The `max(1, …)` / `max(3, …)` floors matter on short levels: without them, a
6-piece level gets a 6.6-piece 2★ threshold, which rounds back to 6 and collapses
the tier. The floors guarantee at least one piece of separation.

The 10%/30% gaps are calibration: 10% is roughly the cost of one comfortable
detour, 30% is roughly the distance between a planned route and a scavenged one.
Widen them and 3★ stops feeling earned; narrow them and the tiers collapse.

### `linesCleared` — 44 levels (`SURVIVE_PIECES`, `KEEP_ZONE_EMPTY`), direction `higherIsBetter`

```python
three = max(worst_lines, best_lines)
two   = max(best_lines, min(three, median_lines))
if two >= three: two = three - 1
one   = max(0, min(two - 1, best_lines))
```

These objectives have a fixed piece count (you must place N pieces), so
*efficiency* has to be measured in lines cleared instead. Consequence worth
stating plainly: **on survival levels, 3★ spends more pieces than 1★**, because
the metric is lines, not pieces. The star tier numbers read backwards if you
compare them to a `piecesUsed` level. That is correct behaviour, not a bug — the
HUD must show the metric, not just the number.

A survival level whose optimal play clears *zero* lines cannot support three
distinct tiers, since the only possible values are 0 and 1. The build now warns
when tiers are not strictly nested, and one level (`ch08-l12 "Preserve"`) was
redesigned from 7 pieces/scattered to 12 pieces/banded precisely because its tier
band collapsed to `[0, 0, 1]`.

## `basis`: why 22 levels are different

| Basis | Levels | Meaning |
|---|---|---|
| `witness-exact` | 178 | 3★ = the exact best run |
| `route-tolerance` | 22 | 3★ has a tolerance band |

All 22 `route-tolerance` levels are `PERFECT_CLEAR`. Emptying an 8×8 board with a
fixed tray is a tightly constrained problem: there are usually only a handful of
routes that end on an empty board at all, and the difference between a clean route
and a scavenged one is small. A strict `best`/`best+10%` band against a
near-unique route is punishing out of proportion to the mistake — one wasted
placement can cost a star that a comparable level would not charge for.

So these levels widen to 12% / 28%, and the file says so explicitly via
`basis`.

This is the honest version of "we measured it": the measurement is exact where the
problem is exact, and banded where a single route leaves no room for a fair band.

## Why nested tiers matter

Tiers are **strictly nested** on all 200 levels:

```
piecesUsed:      1★ = 52  ≥  2★ = 44  ≥  3★ = 40
linesCleared:    1★ = 2   ≤  2★ = 3   ≤  3★ = 4
```

No level can award 2★ while denying 1★. This sounds obvious and is not: an early
build shipped 51 levels where 2★ and 3★ had collapsed to the same threshold,
meaning a player who achieved the 3★ run still only saw two stars. The test
`test_tiers_are_strictly_ordered_and_nested` exists because that happened.

## Star to progression mapping (recommendation)

The campaign data does not dictate progression; it provides what a progression
system needs.

| Question | Recommended answer | Why |
|---|---|---|
| Unlock next level at | 1★ | never wall a player who finished the level |
| Unlock next chapter at | 60% of chapter stars | encourages replay without blocking |
| Show 3★ as | the target, once 1★ is earned | a visible stretch goal, not a mystery |
| Gate any content on 3★ | no | 3★ is mastery, not a key |

`data/campaign.json` carries the chapter index and unlock rules in machine form.

## Undo, and why it is not optional

`limits.allowUndo: true` on all 200 levels.

Every level has a piece budget and a target. Without undo, a single misplaced
piece silently consumes budget the player needed, and the level becomes a memory
test with no feedback loop. With undo, a mistake is recoverable and the 3★ chase
is a planning problem. This is the single highest-leverage rule in the file.

`topOutFails: true` on all 200 levels: filling the board without completing the
objective is a loss, not a "keep going". The two rules together are consistent —
undo lets you fix a *thought*; topping out means the *board* is full.

## What a fair level looks like, in numbers

| Property | Guarantee | Distribution |
|---|---|---|
| Solvable | 100%, replayed witness | 200/200 |
| 3★ achievable | 100%, by construction | 200/200 |
| 1★ achievable by worse play | 100%, second witness kept | 200/200 |
| Tiers nested | 100% | 200/200 |
| Target ≤ measured ceiling | 100%, zero clamps in final build | 200/200 |
| Not finished in one move | 100% | 200/200 |
| Starts with a completed line | never | 0/200 |

Mean solution 18.2 pieces; longest 48; shortest 4.

## The one honest gap

`KEEP_ZONE_EMPTY` level `ch08-l16` and `ch08-l17` are 9 pieces, below the
chapter's other levels, because the zone-geometry cap limits how long a protected
level can run. They earn their difficulty from `precision` and `zone` severity, not
length. A player who judges levels by piece count will find them oddly easy on
paper and hard in practice — which is the intended lesson of chapter 8, but it is
a real inconsistency in the campaign's "later means longer" feel. Documented
rather than smoothed over.
