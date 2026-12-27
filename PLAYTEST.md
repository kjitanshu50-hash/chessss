# BLOCKVERSE — Phase 4 integration (Stage G QA notes)

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173 (host 0.0.0.0 required for previews)
```

## Run tests & build
```bash
npm test         # node --test + vite build via prebuild
npm run typecheck
```

## Campaign mode
Home → 🏆 Campaign Mode → map (200 levels, 10 chapters) → intro modal → play.

## Android (Capacitor / web build)
Build the web release and package with the project's Android tooling:
```bash
npm run build
npx cap add android   # first time; then:
npx cap sync
npx cap open android
```
(Android was not built or device-tested in this phase — the web build is verified; mobile runs via the native shell around the web build.)

## Known limitations
- Zone cells render via an amber emissive pad; no animated zone markers beyond the pad tint.
- Reserved 3D tray lookahead is visual-only; only slot 0 is interactive (enforced at `_place`).
- Adventure (legacy 10-level) and Campaign share the 3D scene; scene reset on screen change.
- Campaign coins are granted per win (1★ +25, 2★ +35, 3★ +45); no coin shop yet.
