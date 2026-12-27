# 05 — The Objective Catalogue

Ten objective types ship. Four are reserved. The distinction is enforced in code:
`tools/bvlib/objectives.py` marks each type `implemented` or not, and the build
refuses to publish a level whose objective is not implemented.

That check is the concrete answer to the design constraint *"do not assume
mechanics that don't exist yet."* It is impossible to sneak a power-up level into
this campaign, because the build exits with an error.

## Shipped objectives

### Clear-count family

| Type | Target range | Shipped | Reads as |
|---|---|---|---|
| `CLEAR_LINES` | 3–30 | 24 | "Clear N lines — rows and columns both count." |
| `CLEAR_ROWS` | 2–18 | 13 | "Clear N full rows. Columns do not count." |
| `CLEAR_COLS` | 2–18 | 8 | "Clear N full columns. Rows do not count." |

`CLEAR_ROWS` and `CLEAR_COLS` are the same mechanic viewed along one axis, and
that is exactly why they teach something `CLEAR_LINES` cannot: clearing rows
means stacking *vertically*, clearing columns means spreading *horizontally*. A
player who has only met `CLEAR_LINES` never has to think about which axis they are
feeding. Chapter 2 exists to make them think about it.

Chapter 1 (lines) precedes chapter 2 (axes) on purpose: axes are meaningless until
the player knows what a clear feels like.

### Exact-count family

| Type | Target range | Shipped | Reads as |
|---|---|---|---|
| `EXACT_LINES` | 3–16 | 23 | "Clear exactly N lines. Over-clearing fails the level." |

The only objective with a *failure by success* condition. Clearing too much is a
loss, so the last few placements become a subtraction problem: which piece can I
place that clears nothing?

This is the most editorially risky objective in the set, because a player can
fail it without ever topping out, and the HUD must say so clearly. Every
`EXACT_LINES` level carries `ux.objectiveText` that states the failure condition
in words, and the engine must surface a distinct "over-cleared" fail reason — not
a generic game over.

### Spatial family

| Type | Target range | Shipped | Reads as |
|---|---|---|---|
| `PERFECT_CLEAR` | 1–3 | 22 | "Empty the entire board N time(s)." |
| `ZONE_CLEAR` | 1 | 22 | "Clear every marked cell in the highlighted zone." |
| `KEEP_ZONE_EMPTY` | 8–30 | 22 | "Place N pieces without ever filling a marked cell." |

**`PERFECT_CLEAR`** needs an empty board at least once. It is the most satisfying
objective in the game and the easiest to make unfair: many different route orders
reach an empty board, so a tight "best pieces" 3★ would punish a player who found
a different (equally correct) route. Those levels therefore set
`stars.basis: "route-tolerance"` and get a wider 3★ band. See
[06-stars-and-fairness.md](06-stars-and-fairness.md).

**`ZONE_CLEAR`** asks the player to empty a marked region. The generator enforces
one hard invariant that a naive design misses:

> **A `ZONE_CLEAR` board must not admit a single-move clear of the whole zone.**

A board can look wide open and still be one placement away from finishing, because
the zone's cells all sit in the same row. Six levels (including a chapter boss)
shipped like this before the check existed — they were "levels" that ended on the
first piece. The fix was not a density heuristic (those were tried and do not
work: openness and near-completion are independent properties). It was an
exhaustive test: for every legal placement of every shape in the piece set, does
the zone empty in one move? If yes, drill the board until it doesn't.

**`KEEP_ZONE_EMPTY`** inverts the objective: the player must *not* play somewhere.
It is the only type where the natural instinct (fill the board) is the losing
move, and it produces the campaign's most distinctive chapter.

### Sequencing family

| Type | Target range | Shipped | Reads as |
|---|---|---|---|
| `COMBO_DEPTH` | 2–5 | 22 | "Reach a streak of N clears in a row — a clear on every placement." |
| `MULTI_LINE_SINGLE_MOVE` | 1–4 | 22 | "Clear L+ lines with a single placement, T times." |

**`COMBO_DEPTH`** requires consecutive placements that each clear something.
Streak length is gated by *piece budget*, not by board hostility, and this is the
campaign's most important honest caveat:

| Depth | Reachable? |
|---|---|
| 2 | yes, comfortably |
| 3 | yes, the chapter's workhorse |
| 4 | yes, and it is the campaign maximum (2 levels) |
| 5 | **only with an unreachable budget** |
| 6 | no |

A hostile board (`checker` at 0.55) *can* produce a depth-5 streak — the probe
found one — but only by dealing far more pieces than any shippable level can
afford, which turns the level into a 90-piece marathon. So depth 5 is authored as
a target on zero levels. `DEMAND_CAP["COMBO_DEPTH"] = 5` stays in the difficulty
model to measure the distance, not to describe an achievable ask.

Chapter 5 is therefore the shortest-feeling chapter in the campaign despite
sitting in the middle. That is a deliberate trade: a 6-deep combo level would be
unfair, not hard.

**`MULTI_LINE_SINGLE_MOVE`** counts placements that clear several lines *at once*
— the classic "row and column together" moment. Two parameters:

```json
"objective": { "type": "MULTI_LINE_SINGLE_MOVE", "target": 5, "lines": 2, "times": 5 }
```

`lines` is the threshold a single placement must meet, `times` is how often.
`target == times` always, so a generic scorer can use `target` alone.

The engine trap worth repeating from
[01-mechanics-contract.md](01-mechanics-contract.md): if the clear routine
deduplicates a row and a column that clear together, every one of these levels
becomes unreachable. The count must be `rows.length + cols.length`.

### Survival family

| Type | Target range | Shipped | Reads as |
|---|---|---|---|
| `SURVIVE_PIECES` | 10–45 | 22 | "Place N pieces without topping out." |

The only objective with no goal *shape* — just endurance. Two consequences:

- `limits.maxPieces == objective.target`: the level ends when the surviving ends.
- Star metric switches to `linesCleared`, because `piecesUsed` is constant by
  definition. **This is the one place where the star tiers read backwards in
  pieces terms** (3★ spends *more* pieces than 1★) — the metric is lines, and
  earning 3★ means surviving *and* clearing a lot along the way.

## Reserved objectives

Declared in the catalogue so the schema never has to change, and refused by the
build so no level can depend on them.

| Type | Blocked on |
|---|---|
| `SCORE_TARGET` | Phase 1's scoring formula (no score exists yet) |
| `CLEAR_COLOR` | coloured blocks (Phase 2) |
| `DESTROY_OBSTACLE` | obstacle blocks (Phase 2) |
| `USE_POWERUP` | power-ups (Phase 2) |

When one of these ships, the change is: flip `implemented: true`, add its
`mechanics` entry to `registry/mechanics.json`, author levels in `specs.py`,
rebuild. The schema, the validator and the client loader need no edits.

## Data integrity

| Check | Where |
|---|---|
| no reserved objective ships | `test_only_implemented_objective_types_are_shipped` |
| `lines`/`times` present iff `MULTI_LINE_SINGLE_MOVE` | JSON Schema conditional |
| `zones` present iff zone objective | JSON Schema conditional + test |
| zone cells filled at start for `ZONE_CLEAR` | `test_zone_cells_are_occupied_for_zone_clear` |
| zone cells empty at start for `KEEP_ZONE_EMPTY` | `test_zone_cells_are_empty_for_keep_zone` |
| no one-move level | `test_no_level_is_solvable_in_one_move` |
