# 02 — The Level Schema (Straw Man v1.0.0)

> **Status: invented, not inherited.**
> When this work started there was no documented Level Engine schema to conform
> to. Rather than block, this repo defines one, ships 200 levels against it, and
> marks every field as *observed from the brief* or *invented here*.
> Phase 1 should adopt it, adapt it, or reject it. Nothing in `data/` is hard to
> re-map — the adapter is described at the end of this document.

Machine-readable: `schemas/level.schema.json` (JSON Schema draft-07,
`additionalProperties: false`, validated across 401 files).

## A whole level

```json
{
  "$schema": "../../../schemas/level.schema.json",
  "schemaVersion": "1.0.0",
  "id": "ch06-l20",
  "levelNumber": 120,
  "chapterId": "ch06",
  "slotInChapter": 20,
  "title": "Precision Strike",
  "role": "boss",
  "board": {
    "rows": 8, "cols": 8,
    "initialGrid": ["00000000", "01101111", "01011111", "00000000",
                    "00000000", "11101110", "00000000", "00000000"]
  },
  "pieceSetId": "premium",
  "tray": {
    "size": 3, "determinism": "sequence", "order": "strict",
    "pieceSequence": ["T4_UP", "RECT_1x3", "T4_RIGHT", "..."]
  },
  "objective": { "type": "MULTI_LINE_SINGLE_MOVE", "target": 5, "lines": 2, "times": 5 },
  "limits": { "maxPieces": 52, "allowUndo": true, "topOutFails": true },
  "stars": {
    "metric": "piecesUsed", "direction": "lowerIsBetter", "basis": "witness-exact",
    "tiers": [{ "stars": 1, "threshold": 52 },
              { "stars": 2, "threshold": 44 },
              { "stars": 3, "threshold": 40 }]
  },
  "requires": {
    "mechanics": ["core.lineClear", "core.placement",
                  "p3.boardPrefill", "p3.deterministicSequence"],
    "engineCapabilities": ["p3.boardPrefill", "p3.deterministicSequence"]
  },
  "difficulty": { "score": 58.3, "band": "expert", "components": { "...": 0.0 } },
  "design": { "archetype": "bandedRows", "signature": "roller",
              "intensity": 0.8, "intent": "CHAPTER BOSS. Five double clears ..." },
  "ux": { "objectiveText": "Clear 2+ lines with a single placement, 5 times",
          "hintText": "...", "tutorialText": null },
  "verification": { "status": "verified", "warnings": [], "bestPieces": 40,
                    "measuredCeiling": 5, "ceilingUnit": "double-clears",
                    "worstWitnessPieces": 52, "restarts": 1,
                    "witnessFile": "ch06-l20.solution.json" }
}
```

## Field by field

### Identity

| Field | Meaning | Author- or machine-written |
|---|---|---|
| `id` | `chNN-lNN`. Stable primary key; never reuse or renumber | machine, from position |
| `levelNumber` | 1–200, global order | machine |
| `chapterId` / `slotInChapter` | position in the campaign | machine |
| `title` | Player-facing name, unique campaign-wide | authored in `specs.py` |
| `role` | `tutorial`, `introduction`, `recovery`, `standard`, `skillCheck`, `gauntlet`, `boss` | authored |

`role` drives the length rules (below) and the difficulty expectations. It is
design metadata: the client can ignore it, the tooling cannot.

**Ship the `title`.** "Level 120" is a chore; "Precision Strike" is a memory.

### Board

`initialGrid` is 8 strings of 8 characters, `"1"` = filled. Row 0 is the top.

Rules enforced by the builder and the tests:

- never a completed row or column at start (see 01-mechanics-contract.md)
- at least 14 open cells, and a free region of at least 10 cells
  (below that, the level can dead-end before the player has made a mistake)
- zone objectives have their zone cells filled (`ZONE_CLEAR`) or empty
  (`KEEP_ZONE_EMPTY`) by construction

### Tray

```json
"tray": { "size": 3, "determinism": "sequence", "order": "strict",
          "pieceSequence": ["..."] }
```

`size` is the on-screen tray count (3 is the convention this campaign assumes).
`determinism: "sequence"` and `order: "strict"` are the contract with the engine:
**deal `pieceSequence[i]` at step i.** `random` is permitted by the schema and
used by zero levels, because random trays invalidate star thresholds.

`pieceSequence` is always at least `limits.maxPieces` long, so a level can never
run out of pieces before hitting its cap. It is emitted exactly as long as the
witness + tail.

### Objective

`type` is one of ten shipped types. Three families:

```json
{ "type": "CLEAR_LINES", "target": 12 }
{ "type": "MULTI_LINE_SINGLE_MOVE", "target": 5, "lines": 2, "times": 5 }
{ "type": "ZONE_CLEAR", "target": 1, "zones": [[[6,2],[6,3],[6,4],[6,5]]] }
```

- `lines`/`times` are **required** for `MULTI_LINE_SINGLE_MOVE` and forbidden elsewhere.
- `zones` is **required** for `ZONE_CLEAR` and `KEEP_ZONE_EMPTY` and forbidden elsewhere.
- `target` is always the number of successful events the player needs. For
  `MULTI_LINE_SINGLE_MOVE`, `target == times` by construction — the redundancy is
  deliberate, so a generic scorer can use `target` without knowing the subtype.

Full catalogue: [05-objective-catalogue.md](05-objective-catalogue.md).

### Limits

```json
"limits": { "maxPieces": 52, "allowUndo": true, "topOutFails": true }
```

`maxPieces` is the piece budget. Two things rely on it:

1. **It is the 1★ threshold for `piecesUsed` levels** — see below.
2. **It is a real fail state**, not a suggestion: running out of pieces without
   completing the objective is a loss.

For survival levels, `maxPieces == objective.target`, because the level ends when
the survivor survives. That coincidence is load-bearing and tested.

`allowUndo: true` everywhere. A block puzzle with a piece budget and no undo is a
guessing game; undo is what makes the 3-star chase fair. `topOutFails: true`
everywhere — it is the natural game-over.

### Stars

```json
"stars": { "metric": "piecesUsed", "direction": "lowerIsBetter",
           "basis": "witness-exact",
           "tiers": [ {"stars":1,"threshold":52},
                      {"stars":2,"threshold":44},
                      {"stars":3,"threshold":40} ] }
```

- `metric`: `piecesUsed` (156 levels) or `linesCleared` (44 survival levels).
- `direction`: `lowerIsBetter` for pieces, `higherIsBetter` for lines.
- `basis`: `witness-exact` (178) or `route-tolerance` (22, all `PERFECT_CLEAR`,
  where the route to an empty board is nearly unique and a strict band against it
  would punish one wasted placement out of proportion).
- `tiers` is always ascending by `stars`, always strictly nested.

**Invariant to implement:** for `piecesUsed` levels,
`tiers[0].threshold == limits.maxPieces`. Spending the entire budget is worth
exactly one star. This is not decoration — it is what makes "1 star" mean "you
cleared it, barely." (The builder defines `maxPieces` *from* the 1★ threshold, so
the identity is structural rather than coincidental.)

Why the numbers: 3★ = the best run the solver found; 2★ = `best + max(1, 10%)`;
1★ = `best + max(3, 30%)`, and `maxPieces` is *defined* as the 1★ threshold. Full rationale and the fairness argument in
[06-stars-and-fairness.md](06-stars-and-fairness.md).

### Requires

Advisory capability tags. The client can use them to gate levels on build
features (`engineCapabilities`) without parsing objectives. Unused levels for an
absent capability are listed in [01-mechanics-contract.md](01-mechanics-contract.md).

### Difficulty

A 0–100 score plus its components, banded:

| Band | Range |
|---|---|
| `trivial` | < 20 |
| `easy` | 20 – 31.9 |
| `moderate` | 32 – 44.9 |
| `hard` | 45 – 57.9 |
| `expert` | 58 – 69.9 |
| `brutal` | ≥ 70 |

Model, weights and limits: [03-difficulty-model.md](03-difficulty-model.md).

**Sort or filter on this; do not gate progression on it.**

### Design

Authoring provenance: `archetype` (board shape generator), `signature` (tray
ordering pattern), `intensity` (0–1 hostility), `intent` (why this level exists).
The client ignores `design` entirely. The team should not delete it — it is what
makes level 137 in 2027 still explicable.

### UX

Pre-written strings: `objectiveText` (the HUD line), `hintText` (one nudges,
never the answer), `tutorialText` (first-time overlay, mostly null). Written by
the builder from the objective so 200 levels do not drift in tone. Rewrite them
freely — they are content, not data.

### Verification

The receipt:

| Field | Meaning |
|---|---|
| `status` | `verified` (proved), `unverified` (never ship) |
| `warnings` | anything the builder had to do to make it fair |
| `bestPieces` | length of the shipped witness |
| `measuredCeiling` | most the board was measured to deliver for this objective |
| `ceilingUnit` | what that ceiling counts (`lines`, `double-clears`, `pieces`) |
| `worstWitnessPieces` | the deliberately worse 1★ witness length |
| `restarts` | solver restarts used |
| `witnessFile` | the solution in `data/solutions/` |

`measuredCeiling` is the anti-fantasy field. A level may never ask for more than
its board demonstrated. When an authored target exceeded its ceiling, the builder
clamped it and recorded a warning — the final build has **zero** such clamps,
meaning every authored target is at or under its measured limit.

## Companion artefacts: `registry/`

Five flat lookup tables ship alongside the levels so a client never has to parse
200 files to draw a piece or resolve an objective. They are generated by the same
build and are safe to hand to a renderer:

| File | Contents | Client needs it for |
|---|---|---|
| `registry/pieces.json` | all 16 shapes, cells normalised to the origin, plus `size`, `height`, `width`, `awkwardness`, `family` | drawing the tray |
| `registry/objectives.json` | the 10 shipped + 4 reserved types, `implemented`, `blockedBy`, `requiresMechanics`, target ranges, blurb template | HUD text, level gating |
| `registry/mechanics.json` | every capability tag with `status: implemented \| requested` | build-time feature gating |
| `registry/archetypes.json` | the 21 board generators with their intensity semantics | level-design tooling only |
| `registry/sequences.json` | the 9 tray signatures | level-design tooling only |

Every file carries `schemaVersion: "1.0.0"` at the root. The piece table is the
one the client actually needs: a piece is a list of `[row, col]` offsets, so a
renderer can draw any shape without per-shape code.

```json
"RECT_1x3": { "cells": [[0,0],[0,1],[0,2]], "size": 3,
              "height": 1, "width": 3, "family": "rect" }
```

## The adapter: if Phase 1 already has a schema

Nothing here is load-bearing except the *semantics*. Map as follows:

| Straw-man field | Likely Phase 1 field | Note |
|---|---|---|
| `board.initialGrid` (strings) | `grid: number[][]` | trivial transpose |
| `tray.pieceSequence` (ids) | `pieces: string[]` | id → shape lookup |
| `pieceSetId` | inline piece defs | use `registry/pieces.json` |
| `objective` | your own enum | the 10 types are semantic, not syntactic |
| `limits.maxPieces` | `pieceLimit` / `moves` | |
| `stars.tiers` | `thresholds` | keep nesting |

Write the adapter once, in the loader, and the 200 JSON files never change.
If the real schema is structurally incompatible, the honest move is to say so and
regenerate from `tools/bvlib/specs.py` — the design table is the source of truth,
and re-emitting 200 files takes two minutes.
