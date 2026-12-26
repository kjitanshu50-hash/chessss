# BLOCKVERSE Phase 2 — Arena AI Copy-Paste Prompts

Paste these into the relevant session. Each prompt is self-contained: it names
exact repo paths, the integration contract, and acceptance criteria. The logic
engine (`phase2/`) is **done, typecheck-clean, 14/14 tests green** on branch
`phase-2-mechanics` — the prompts below cover integration and the remaining
Phase 2 scope (animations, new mechanics, level content).

---

## Prompt A — Give to the PHASE 1 session (3D foundation): wire the mechanics engine

```
TASK: Integrate the Phase 2 mechanics engine into your 3D game layer.
Repo: same GitHub repo, branch `phase-2-mechanics` (logic is complete; do NOT
rewrite anything under phase2/ — consume it).

WHAT EXISTS (read these first):
- phase2/index.ts            — public API barrel. Import ONLY from here.
- phase2/engine.ts           — Phase2Engine: the single entry point.
- phase2/core/contracts.ts   — IBlock / IBoard / IMechanicsConfig seam.
- phase2/core/events.ts      — EventBus + GameEvent + AnimationDescriptor.
- phase2/core/memoryBoard.ts — reference IBoard impl (copy the shape).

REQUIRED WORK (TypeScript, no rendering changes in phase2/):
1. Implement `Phase1Block implements IBlock` wrapping your 3D block objects
   (fields: id, kind, color, pos, destroyed, plus kind-specific: iceLayers,
   bombRadius, crystalIntegrity, specialEffect). Keep a bidirectional map
   {3D object <-> IBlock} via the `id` string.
2. Implement `Phase1Board implements IBoard` as a thin adapter over your real
   grid. Delegate getCell/setCell/removeBlock/isWithinBounds/neighbors/allBlocks.
3. Construct once per game: `new Phase2Engine(phase1Board, config?, rng?)`
   (rng: `createRng(seed)` for deterministic replays/tests).
4. Subscribe to events at startup and map them to 3D FX:
   - blockDestroyed -> destruction VFX (use e.animation: kind/intensity/durationMs)
   - blockDamaged   -> ice-chip / crack FX
   - comboTriggered -> screen shake / shockwave (e.multiplier drives HUD score)
   - specialTriggered, powerUpActivated, mechanicResolved -> FX + HUD
5. Call `engine.resolveMatch(matchedBlocks)` whenever YOUR matcher finds a
   match; call `engine.activatePowerUp(type, target?, color?)` on player input;
   call `engine.noteQuietMove()` after a move that cleared nothing.
6. After each resolve, read the returned {clearedBlockIds, scoreGained} and
   animate only those ids; refill gravity stays YOUR responsibility (call
   board.setCell for new blocks wrapped in Phase1Block).

ACCEPTANCE:
- A match in your 3D scene destroys neighbors around a Bomb, chips Ice once
  per match, cannot break Crystal, and Combo multiplier shows in HUD.
- `npx tsc --noEmit` stays clean; add an integration test under tests/.
```

## Prompt B — Advanced block destruction animations (3D FX session)

```
TASK: Build the destruction FX layer for BLOCKVERSE driven entirely by data
events. Do not compute gameplay — the engine already decides what dies.

READ: phase2/core/events.ts (GameEvent union, AnimationDescriptor with
kind: "burst" | "shockwave" | "iceShatter" | "crystalShatter" | "lineBeam" |
"colorWave" | "sparkle", intensity 0..1, durationMs), phase2/core/types.ts.

REQUIRED:
1. A generic `AnimationPlayer` that consumes the EventBus and spawns/despawns
   particle/mesh effects keyed by AnimationKind; scale magnitude and duration
   by `intensity` and `durationMs`.
2. Per-kind effects: Bomb=burst+shockwave, Ice=iceShatter (per layer chipped,
   blockDamaged), Crystal=crystalShatter, Line/Cross special=lineBeam along
   row/column, ColorClear=colorWave sweeping all matched colors,
   BombSpawn=implosion then flash, PowerUps=sparkle at target.
3. `mechanicResolved` ends the burst window: when it arrives, any still-alive
   queued FX may finish, then the board unlocks (input gating hook).
4. Deterministic option: accept the engine's rng so FX jitter (particle
   scatter) is seedable for replay capture.

ACCEPTANCE: every emitted GameEvent produces exactly one visual; a
3-bomb-chain shows 3 staggered bursts + one combined shockwave; no FX code
imports anything from phase2/mechanics/.
```

## Prompt C — New gameplay mechanics extension (engine session, next increment)

```
TASK: Extend phase2/ with the next gameplay mechanics WITHOUT breaking the
existing contract. Branch: phase-2-mechanics. All changes engine-agnostic TS,
unit-tested with vitest, no rendering imports.

CANDIDATE MECHANICS (implement in this order, one commit each):
1. Stone/rock obstacle: like Crystal but destroyed by TWO bomb hits
   (add stoneHits to IBlock kind data; destruction.ts decrement rule).
2. Chain/Lightning special: SpecialEffect.ChainClear — clears all blocks in
   the same row OR column with a zig-zag hop of up to N cells (config:
   chainHopMax). Add to SpecialEffect union + specialTargets + tests.
3. Gravity + refill helper: pure function `applyGravity(board, rng?)` returning
   {moved: Array<{id, from, to}>, spawned: IBlock[]} that Phase 1 may call
   after resolveMatch; engine never mutates the 3D scene, only the IBoard.
4. Level objective hooks: interface ILevelObjective { isComplete(result:
   ResolutionResult, board): boolean } + 3 impls (ClearAllCrystal,
   CollectColor{x}, ReachScore) + events when completed.

RULES:
- Extend types/contracts additively; do not rename or remove existing fields.
- Every new rule path needs tests in tests/ (mirror tests/phase2.test.ts style).
- Update DEFAULT_MECHANICS_CONFIG with any new tunables and keep mapping 1:1
  to future Unity C# (no TS-only tricks).
ACCEPTANCE: `npm run typecheck && npx vitest run` green; phase2/index.ts
re-exports every new public symbol.
```

## Prompt D — QA / determinism sweep (review session)

```
TASK: Adversarial QA of the Phase 2 engine (branch phase-2-mechanics, paths
phase2/ + tests/). Do not add features. Find and fix correctness bugs.

FOCUS AREAS:
1. resolveClear: seed visited-dedup when a block is reachable via both a bomb
   blast and a special line; double-detonation of the same bomb; BombSpawn
   origin conversion when origin is Ice or Crystal.
2. Combo: grace window across mixed power-up + match calls; ComboBoost
   consumed exactly once; resetCombo on level restart.
3. Power-ups: targeting empty cells / out-of-bounds / destroyed blocks;
   Shuffle preserving kind+color multiset; Thaw on a 1-layer and 0-layer ice.
4. RNG: same seed => identical clear sequence for a scripted board (add a
   golden replay test).
DELIVERABLE: failing-test-first fixes, one commit per defect, summary list of
each defect + repro in the PR/commit message. Keep typecheck clean.
```

---

### Session routing map

| Session | Prompt | Owns |
|---|---|---|
| Phase 1 (3D foundation) | A | IBlock/IBoard adapters, event→FX wiring |
| 3D FX / VFX | B | AnimationPlayer, per-kind destruction FX |
| Phase 2 engine (this repo) | C | Stone, Chain special, gravity, objectives |
| QA | D | Determinism + edge-case sweep |
