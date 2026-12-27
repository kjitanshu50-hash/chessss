# 01 — The Mechanics Contract

This campaign uses **classic block-puzzle mechanics only**. That was a hard
constraint from the brief, not an aesthetic preference, and it shaped every
level in the repo.

## What the player can do today

| Mechanic | Status | Used by |
|---|---|---|
| Place a piece on the 8×8 grid | exists (Phase 1) | all 200 levels |
| Complete a row or column → it clears | exists (Phase 1) | all 200 levels |
| Top out → game over | exists (Phase 1) | all 200 levels |

That is the entire interaction surface. Every one of the 200 levels is beatable
with those three rules and nothing else. No level in this repo requires:

- special blocks, bombs, or line-clearing power-ups
- obstacles, locks, ice, or immovable blocks
- garbage rows, gravity, or timed drops
- colour matching, rotation, or flipping
- multi-piece drag, hold slots, or swap

## What the campaign does need from the engine

Three capabilities. All three are *engine-side* features, not player-facing
mechanics — the player never sees a new button.

### `p3.deterministicSequence` — the tray is a fixed list

**Needed by: all 200 levels.**

The tray must deal pieces from the level's authored `tray.pieceSequence` in
order, not from a random bag. Every level's star thresholds are derived from a
specific run of a specific sequence; if the engine randomises the tray, those
thresholds become meaningless and some levels become unbeatable with bad luck.

This is the single most important requirement in this document. A campaign
level is a *puzzle*, and a puzzle with a random tray is a slot machine with a
scoreboard.

### `p3.boardPrefill` — levels start with blocks on the board

**Needed by: 159 of 200 levels.**

The starting grid is authored, not empty. The engine loads `board.initialGrid`
as eight 8-character strings (`"0"` empty, `"1"` filled) before the first piece
is dealt.

Note the invariant the builder enforces: **no level starts with a completed row
or column.** A pre-filled line that clears on load creates an ambiguous zero-move
state (does it score? does it count toward a target?). Chapter 1 teaches on an
empty board precisely because that invariant holds there for free.

41 levels start empty — the first levels of each chapter, where the board itself
is not the lesson.

### `p3.comboTracking` — count multi-line placements

**Needed by: 22 levels.**

The engine must report, per placement, *how many* lines cleared at once — not
just that a clear happened. One placement can complete a row and a column
simultaneously; that is 2 lines, one move.

Cheapest implementation: your `clearLines()` almost certainly already collects
the completed rows and columns before removing them. Return the count.

```js
const { cleared, rows, cols } = clearLines(board);   // existing call site
const comboCount = rows.length + cols.length;         // the whole feature
```

**The trap, measured:** a first implementation collected rows and columns and
then overwrote the set, so a placement clearing row 3 *and* column 3 counted as
one line. Everything still "worked" — levels completed, stars awarded — but
`MULTI_LINE_SINGLE_MOVE` levels became unreachable, because a 2-line objective
only ever saw 1. If a multi-line level feels impossible on device, this is why.
The invariant: **a row and a column clearing together count twice**, and the
test `test_row_and_column_clear_together` pins it.

## Engine capability summary, as shipped data

```json
"requires": {
  "mechanics": ["core.lineClear", "core.placement",
                "p3.boardPrefill", "p3.deterministicSequence"],
  "engineCapabilities": ["p3.boardPrefill", "p3.deterministicSequence"]
}
```

`p3.comboTracking` appears in `engineCapabilities` only on the 22 levels that
actually need it, so an engine without combo tracking can still ship 178 levels
while the rest are patched.

## Piece sets

Levels reference `pieceSetId`. Two sets ship:

| Set | Contents | Levels |
|---|---|---|
| `premium` | all 16 pieces: rects, L/J/T/S/Z tetrominoes, corners, plus | 200 |
| `blitzCore` | rectangle pieces only | 0 (escape hatch) |

`blitzCore` exists as a **de-risking path**: if the live engine only implements
rectangular pieces, run

```bash
python3 tools/build_campaign.py --piece-set blitzCore --out data/levels-blitzcore
```

and get a complete 200-level campaign built from rectangles alone, with the same
guarantees. It is deliberately not the shipped default, because tetrominoes and
corners are what make the board shapes interesting.

## What was deliberately not used

Reserved objective types exist in the catalogue but **no level uses them**, and
the builder refuses to publish a level that does:

`SCORE_TARGET`, `CLEAR_COLOR`, `DESTROY_OBSTACLE`, `USE_POWERUP`

Each needs a mechanic Phase 2 has not shipped. They are declared so the schema
does not have to change when those mechanics arrive — see
[05-objective-catalogue.md](05-objective-catalogue.md).
