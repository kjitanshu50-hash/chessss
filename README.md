# 🔳 BLOCKVERSE

A premium 3D mobile block puzzle game with a traditional endless mode and a
Candy-Crush-style campaign. Built with Three.js (3D), vanilla JavaScript,
HTML/CSS, and Supabase (progress/leaderboards) — designed mobile-first in
portrait orientation.

## Phase 1 — What's included

**Classic Mode (endless, fully playable)**
- 8×8 board with 3 pieces dealt at a time, drag & drop (touch + mouse)
- 26 weighted shapes, 8-colour palette, validity ghost preview, invalid-drop feedback
- Row & column clears (simultaneous clears supported), combo scoring, simultaneous-line bonus
- Automatic tray refill, **game-over detection**, best-score tracking, restart flow

**Adventure Mode (map + 10 playable levels)**
- Candy Crush-style level select: winding path, chapter banners, locked/current/completed
  nodes, 1–3 stars, coin rewards
- Level 1–10 across 2 chapters (First Steps, Frostbite) with varied objectives:
  score, rows, columns, limited moves, frozen-block destruction, blockers
- Data-driven level engine — see "Level system" below

**Cross-cutting**
- Premium 3D scene: rounded blocks, lighting + shadows, placement pop, clear particles,
  ghost preview, tray deal/return animations, idle camera sway
- Local save system (localStorage): profile, best score, level progress, stars, coins, settings
- Supabase integration (anonymous sign-in + RLS-secured tables) — **fully wired, falls back
  to local-only when unconfigured**
- Synthesized WebAudio SFX + generative ambient music (no audio assets)
- HTML/CSS premium mobile UI: home, level map, HUD, modals, toasts, settings, leaderboard

## Folder structure

```
src/
  core/
    logic.js      — pure board logic (placement, clears, frozen blocks, scoring) — no DOM
    pieces.js     — shape catalog, colour palette, random dealing
    scene.js      — Three.js 3D scene: board, pooled block meshes, tray, ghost,
                    particles, tweens, raycast picking, drag movement
    game.js       — PuzzleGame controller shared by both modes (drag/drop, scoring,
                    tray refill, game-over detection, win/fail hooks)
    audio.js      — synthesized SFX + generative ambient music (WebAudio)
  data/
    levels.js     — CHAPTERS + first 10 LEVELS (fully data-driven) + lookup helpers
  services/
    storage.js    — localStorage save/load/reset + unlock/star helpers
    supabase.js   — Supabase client (anon key only), anonymous sign-in, score/progress
                    push + pull, leaderboard fetch — local-only fallback
  ui/
    screens.js    — HTML/CSS overlay screens (home, map, HUD, modals, toasts)
  modes/
    classic.js    — Classic endless mode controller
    adventure.js  — Adventure level engine (interprets level configs)
  main.js         — app entry: screen router, boot sequence, Supabase background sync
tests/
  logic.test.js   — unit tests for placement / clears / frozen blocks / scoring
  engine.test.js  — full-game simulation (game-over detection, level config validity)
```

## How to run

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173 (0.0.0.0:5173)
npm run build      # production bundle into dist/
npm run preview    # serve the production build
npm test           # run the test suite (node --test)
```

Open the dev URL on a phone or in a mobile-sized viewport (portrait, ~390×844).

## Supabase (optional, frontend-safe)

Copy `.env.example` → `.env.local` and fill in your project's **publishable** key:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_YOUR_KEY
```

The frontend only ever uses the publishable/anon key. The service-role key is
never used or committed. The game is fully playable offline — local storage
always stands in when Supabase is unreachable or unconfigured.

**Database schema (applied via migration):**
- `profiles(id, display_name, avatar_url, coins, created_at, updated_at)`
- `classic_scores(id, user_id, score, lines_cleared, max_combo, created_at)`
- `level_progress(user_id, level_id, stars, best_score, completed_at)`
- `leaderboard` view: best Classic score per display name
- Row Level Security enabled on all tables; owner-scoped policies; profiles
  readable by everyone, updatable by owner only

**Remaining Supabase work:** auth (real accounts beyond anonymous sign-in),
leaderboard ranking from a single source of truth, coin sync. See "Remaining tasks".

## Phase 2 — mechanics engine

The Phase 2 engine (vendored TypeScript under `phase2/`) is wired in as a
drop-in mechanics layer. It is compiled to plain JS in `.build/phase2/` (git-ignored,
regenerated on demand — never commit the output), which the controller imports
from Node and Vite alike.

```bash
npm run build:phase2   # tsc -p tsconfig.build.json → .build/phase2/
```

**What it adds (opt-in — off by default, see below):**
- **Bombs** — detonate in a radius (default 1), chain into adjacent bombs
- **Ice** — frozen cells (2-layer) crack one layer per clear, survive a line clear, and melt instantly under bombs
- **Crystals** — indestructible to a plain clear; shatter in a bomb blast
- **Special blocks** — row/column/area/beam/colorClear effects
- **Combos** — engine-tracked combo with a grace window; resets on quiet moves
- **Power-ups** (hooks) — Hammer / Bomb / Crystal / ColorBomb / Shuffle /
  Thaw / ComboBoost via `game.activatePowerUp(type, target?, color?)`
- Regulated scoring: engine-owned `scoreGained` / `blocksCleared` / max combo
- Per-move stats and an event sink the controller maps to 3D FX
  (`blockDestroyed` / `blockDamaged` / `comboTriggered` / `specialTriggered` /
  `powerUpActivated`)

**Wiring:** `PuzzleGame` owns a `MechanicsBridge` (one per game). With mechanics
ON, line clears are resolved by the engine — Phase 1 `logic.js` supplies only
placement + line detection. With mechanics OFF (`mechanics: false`), the
original Phase 1 `applyMove` path runs unchanged, so all existing Classic and
Adventure gameplay is preserved byte-for-byte in behaviour.

**Level setup (additive config, backward compatible):**

```js
game.newGame({
  bombs: [[x, y], ...],                  // pre-placed bombs (radius 1)
  crystals: [[x, y], ...],               // pre-placed crystals
  specials: [[x, y, effect], ...],       // pre-placed specials ('lineH' | 'lineV' | 'area' | 'beam' | 'colorClear')
  mechanics: true,                       // explicit opt-in (default: false)
  seed: 42,                              // optional fixed RNG seed (deterministic)
});
```

**Default: mechanics are OFF.** Both Classic and Adventure run the original Phase 1
rules exactly (same scoring, same frozen semantics, same combo) until a level or
mode explicitly opts in. Adventure levels opt in via one config key:

```js
{ id: 12, mechanics: true, seed: 42, bombs: [[2, 2]], /* ... */ }
```

(Classic is endless; wire it to `mechanics: true` from its mode options if you
want mechanics there too.) Do NOT enable mechanics for levels whose objectives
require frozen cells to be broken by plain matches — the Phase 2 engine chips
ice instead (see limitations below).

**Interface mapping (documented in `src/core/phase2/adapters.js`):**
Phase 1 cells are plain objects (`{ c }` normal / `{ f }` ice). The adapter
wraps them in place into full Phase 2 blocks (`kind`/`id`/`color`/`pos`/...),
keeping identity so a single object serves both readers. Palette teal and pink
map to Green and Red respectively (Phase 2 enum has no teal/pink) —
documented, display-hint only. The frozen cell keeps a live `f` getter/setter
synced to `iceLayers` so Phase 1 rendering and logic stay unchanged.

**Known limitations / QA items (tracked):**
- The vendored engine's ice semantics differ from Phase 1: a match that chips ice
  to 0 survives the pass (ice is destroyed on the NEXT match). This is unchanged
  vendored behaviour, not an integration bug — a QA session should decide whether
  to fix it in the engine. Do not enable mechanics on levels whose frozen
  objectives rely on plain-match destruction until this is harmonized.
- Power-up HUD / button wiring is NOT in this phase — `activatePowerUp()` is a hook.
- Audio pitch multiplies and combo-specific 3D bursts are not wired; only
  shockwave/shake/chip FX are.
- Combo semantics differ from Phase 1 (grace window absorbs one quiet move;
  `maxCombo` tracked by the engine). Fine for new levels; Classic keeps Phase 1
  combos by default.
- Power-up buttons / HUD wiring are NOT in this phase — `activatePowerUp()` is a hook.
- Audio pitch multiplies and combo-specific 3D bursts are not wired; only
  shockwave/shake/chip FX are.
- Integration tests run under `node --test` (no DOM); the full in-browser
  smoke test is still pending a device.

## Phase 4 — Campaign integration (200 levels, 10 chapters)

Phase 3's 200-level, 10-chapter campaign is integrated into the integrated game as
a standalone **Campaign Mode**, alongside Phase 1 and Phase 2. The legacy 10-level
Adventure mode is preserved unchanged (ids 1–10 live in `src/data/levels.js` and
`save.levelProgress`); the campaign lives in `src/data/campaign.js` (generated)
and `save.campaign.levelProgress` — identifiers never collide.

**How it works**
- `node tools/generate-campaign-bundle.mjs` regenerates `src/data/campaign.js`
  from the Phase 3 source (levels + solutions + registry, validated: 200 levels,
  30 pieces, tier nesting, complete-line-free initial grids, zone legality).
  Do not hand-edit the bundle.
- `src/core/campaign.js` — pure level/objective/star/unlock logic, mirroring the
  Phase 3 Python (objectives.py / grid.py / generate.py) exactly. No DOM, no scene,
  no audio. Level ids: `chNN-lNN`.
- `src/modes/campaign.js` — the Campaign mode: strict sequence tray (3-piece
  lookahead, only slot 0 interactive), objective tracking, budget-based fail,
  win/fail → save → next level. Phase 2 mechanics are never enabled (Stage F).
- `PuzzleGame` (src/core/game.js) dispatches to a campaign placement path when
  `config.campaign` is set. Classic and Adventure paths are unchanged.
- Zone cells are tinted amber in the 3D scene (`syncBoard(board, zones)`); non-active
  tray slots are dimmed (`setTray(tray, activeIdx)`). Both optional; Phase 1/2
  behaviour is identical when no activeIdx is passed.

**Stars** — `awardStars` mirrors Phase 3: `piecesUsed` tiers (witness-exact or
route-tolerant) and `linesCleared` tiers for SURVIVE_PIECES/KEEP_ZONE_EMPTY.
Tiers strictly nested. maxPieces = 1★ threshold for piecesUsed levels; for
linesCleared levels maxPieces = the objective target.

**Unlock policy** — chapter N+1 needs ≥ minStars earned in chapter N (including
≥ 1★ on the boss level of chapter N). Level N+1 in a chapter needs ≥ 1★ on the
previous level. See `save.campaign.levelProgress`.

**Replay (Stage D, enforced by tests)** — all 200 published witnesses replay
through the actual `PuzzleGame` code path; each witness's tray sequence must
match slot-0 availability, per-move line counts must match reality, the game
must complete exactly at the published final move (never early), 3 stars must
be awarded, and the budget must not be exceeded. `node --test` = 60/60 green.

**Determinism (Stage C)** — campaign mode is fully deterministic: same level +
same actions = same result, restart restores the initial board and the exact
piece sequence. The campaign is not seeded/random — the tray is the published
`tray.pieceSequence` in strict order.

## Level system (data-driven)

Every level is one config object in `src/data/levels.js`:

```js
{
  id: 6,                    // unique id, drives unlock order
  chapter: 2,               // chapter id
  name: 'Cold Snap',        // display name
  objectives: [{ type: 'cols', target: 3 }],   // ALL must complete to win
  moveLimit: 18,            // null = unlimited
  starThresholds: [700, 1200, 2000],          // 1/2/3 star score thresholds
  blockers: [[0, 0], [7, 0]],                 // pre-filled normal cells
  frozen: [[3, 3], [4, 3]],                   // pre-filled 2-layer frozen cells
  shapePool: null,                            // optional array of shape ids
  reward: 120,                                 // coins on completion
}
```

The engine (`modes/adventure.js`) reads the config and enforces objectives,
move limits, star thresholds, rewards and unlock progression — no per-level
gameplay code. Adding levels means adding one config object; the design scales
to 1,000–2,000+ levels unchanged (map UI, unlock logic and the HUD all read
from the same data).

Objective types: `score` (reach a target score), `rows` / `cols` (clear N
lines), `frozen` (destroy N frozen cells). Levels may combine multiple
objectives, and optional `shapePool` constrains the dealt shapes.

## Controls

- **Drag** a tray piece onto the board — a ghost preview shows validity
  (green = valid, red = invalid)
- **Drop** to place; on a clear, blocks burst into particles
- **Pause** via the HUD button; **Retry / Home** from game-over / level modals
- Portrait phone layout; landscape screens are supported by camera fit

## Performance notes

- One shared `RoundedBoxGeometry` and one material per colour (cached),
  pooled board meshes (max 80) — no per-move allocations
- Pixel ratio capped at 2; a single shadow-casting light; PCF soft shadows
- Particle pool (600 max) with pre-allocated buffers; pooled tray meshes
- No texture assets; gradients and materials are procedural

## Testing

```bash
npm test
```

42 tests: 18 existing unit tests + 24 Phase 2 integration tests
(adapter identity/wrap, bomb radius + chaining, ice chip/melt, crystal
indestructible/shatter, combo grace-window tracking, special row-clear,
power-ups, controller-path parity with and without mechanics, Phase 1 frozen
semantics). Run `npm test`.

## Remaining tasks

- **Classic:** daily challenge (placeholder on home), share-score / richer HUD stats
- **Adventure:** the remaining 190 designed levels (data + map auto-scale;
  chapters 3+ with new mechanics)
- **Supabase:** real account sign-in (beyond anonymous), leaderboard polish,
  coin sync across devices
- **Polish:** Game over / level-complete animation polish, more ambient music
  variation, end-of-chapter celebration screens
- **QA:** on-device touch testing on a real Android browser — this sandbox
  could not run a mobile browser, so touch handling is verified by code review
  and unit tests, not a live tap-test

## Known limitations

- No real auth yet (anonymous sessions) — a fresh browser profile starts fresh
  scores (local save + Supabase both sync when configured)
- The game is not yet in an app store; it is a web app (PWA-ready scaffold)
- No celebration/share-sheet screens beyond Phase 1
