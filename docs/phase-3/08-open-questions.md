# 08 — Open Questions for Phase 1

Everything below is an assumption this repo had to make in order to ship. Each
one has a **default already implemented** and a **cost if wrong**, so Phase 1 can
answer without blocking.

## Blocking (answer before integrating)

### Q1. Does a Level Engine schema exist?

**Assumed:** no. This repo defines a straw-man schema v1.0.0 and marks it as
invented.

**If it does exist:** do not force it. Use the adapter table in
[02-level-schema.md](02-level-schema.md) § "The adapter". The JSON files are
generated, so the cost is a loader change plus a two-minute rebuild — not a
re-authoring.

**If it does not exist:** adopt, adapt, or reject v1.0.0. It has 200 levels and
401 validating files behind it, which at least makes it a *tested* proposal. It is
not sacred: `additionalProperties: false` will reject any field you add, which is
deliberate friction.

### Q2. Can the tray be deterministic?

**Assumed:** yes. All 200 levels set `tray.determinism: "sequence"`.

**If no:** this campaign cannot ship as designed. Star thresholds are derived from
specific runs of specific sequences; a randomised tray makes them arbitrary and
makes some levels unwinnable by luck. The minimum viable fix is **seeded** RNG per
level (same tray for every player, every attempt), which preserves the puzzle
property without requiring a hand-built sequence UI.

**Cost if wrong:** either a redesign of the tray system, or regeneration of all
200 levels with a different (random) model — the second would invalidate every star
threshold and every witness.

### Q3. Is the grid 8×8?

**Assumed:** yes. `board.rows`/`board.cols` are per-level and validated, but every
level, every archetype and every solver heuristic is tuned for 8×8.

**If it is not** (e.g. 10×10 or 9×9): the archetype generators need per-size
retuning, and the piece set needs rectangles longer than 5 to stay interesting.
Budget a week; do not expect a parameter change to work.

## Important (answer before tuning difficulty)

### Q4. Does the engine have undo?

**Assumed:** yes — `limits.allowUndo: true` on all 200 levels.

**If no:** the 3★ chase becomes a memory test. The cheapest fix is per-level undo
(rewind the last placement), which this data already permits, because levels have
no time element.

### Q5. Is there a score, and does it matter?

**Assumed:** no score is used. `SCORE_TARGET` is a reserved objective and no level
depends on points.

**If a score exists:** it must not be part of star tiers in this campaign. Mixing
score and efficiency into one star metric produces awards players cannot reason
about. Keep score as flavour; keep stars on pieces or lines.

### Q6. What happens when the player runs out of pieces?

**Assumed:** it is a loss (`limits.topOutFails: true`, and `maxPieces` is a hard
budget).

**If the engine refills the tray indefinitely:** `maxPieces` must still be enforced
as a *fail* condition, or 1★ (which equals `maxPieces` on piecesUsed levels)
becomes unreachable-by-failing and the whole band shifts.

## Nice to answer (does not block)

### Q7. Does the client render the zone?

Zone objectives need a visible highlight; `ux.objectiveText` describes the goal
but cannot show *where*. Six levels (`ch07`) depend on the player seeing the zone
before their first placement. Cheap version: tint the zone cells on the preview
board.

### Q8. Are the titles and hint strings final?

They were written by the builder to keep tone consistent, not by a writer. They are
content, not data — rewrite freely. `design.intent` is the field to read if you
want to know what a level is *for* before renaming it.

### Q9. Should `registry/` be shipped or derived?

It is shipped as flat lookup tables (pieces, mechanics, objectives, chapters,
signatures) so the client does not need to parse 200 files to draw a piece. If the
client already has piece definitions, ignore `registry/pieces.json` and read
`pieceSetId` + `tray.pieceSequence` against local definitions.

## Known design debt (this repo's own, not yours)

Tracked honestly so it does not get lost:

1. **Two weak finales.** Boss rank within its chapter: 1st, 5th, 2nd, 1st, 2nd,
   7th, 1st, 2nd, 1st, 4th. Chapter 2's boss (`Tectonic`, D 48.2) sits below its
   gauntlet (`The Press`, D 57.6); chapter 6's boss (`Precision Strike`, D 58.3)
   sits below its gauntlet (`The Wedge`, D 71.8). Gauntlets are *allowed* to spike
   higher — they are optional. But both bosses should be raised rather than left as
   the fourth- and seventh-hardest level in their own chapter. The blocker is
   measured ceilings: the boss objectives are already at their board's ceiling.
   Fix is a board redesign, not a target bump.
2. **`COMBO_DEPTH` tops out at 4.** Depth 5 is unreachable within a shippable
   piece budget. Documented in [05-objective-catalogue.md](05-objective-catalogue.md);
   the fix would be a new mechanic (Phase 2), not a level tweak.
3. **Chapter 8's short levels.** `ch08-l16`/`l17` are 9 pieces because protected
   zone geometry caps length. They are hard, but they read as short.
4. **Two `recovery` levels are longer than intended** (28 pieces at `ch02-l14`),
   because line objectives are not ceiling-clamped and the solver's route was
   simply long. Not a fairness bug; a pacing blemish.
