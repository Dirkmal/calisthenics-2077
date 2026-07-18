# Skill//OS — Calisthenics Skill Trainer

A mobile-first, offline-capable PWA that coaches you from your current level toward advanced calisthenics skills — planche, L-sit, human flag, and more — over a self-paced training cycle. No backend, no accounts, no network calls at runtime: everything lives in IndexedDB on your device.

## Tech stack

Vite + React + TypeScript, Tailwind CSS, Dexie (IndexedDB), Zustand, `vite-plugin-pwa`, Recharts, `@lottiefiles/dotlottie-react`.

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. The service worker registers in dev too (`devOptions.enabled`), so you can test offline behavior without building.

```bash
npm run build     # production build to dist/
npm run preview   # serve the production build locally at :4173
```

## Installing to a phone home screen

1. Deploy `dist/` to a static host (see below) or run `npm run preview` and open it on your phone over the same network.
2. Open the URL in Safari (iOS) or Chrome (Android).
3. **iOS**: tap Share → "Add to Home Screen". **Android**: tap the browser menu → "Install app" (or you'll see an automatic install prompt).
4. Launch it from the home screen icon — it opens full-screen, no browser chrome, and works with the network off.

## Deploying to a static host

The app is 100% static (no server, no environment variables, no build-time secrets) — `npm run build` produces a self-contained `dist/` folder that works on any static host.

- **Netlify**: drag-and-drop `dist/`, or connect the repo with build command `npm run build` and publish directory `dist`.
- **Vercel**: import the repo, framework preset "Vite" — it auto-detects the build command and output directory.
- **GitHub Pages**: run `npm run build`, then publish `dist/` to the `gh-pages` branch (e.g. via the `gh-pages` npm package or a GitHub Actions workflow). Routing uses `HashRouter`, so it works out of the box on GitHub Pages without any rewrite-rule configuration.

Whichever host you pick, no server-side rendering or API routes are needed — it's a pure static asset bundle plus a service worker.

## Adding real Lottie or video assets later

Every exercise/level has an optional `mediaAssetId` pointing at a `MediaAsset` row (`type`, `source`, `fallbackText`, `provenance`). Two exercises (`ex-planche-lean`, `ex-support-hold`) already demonstrate the pattern with looping, CSS-animated SVGs — see `public/media/*.svg` and `src/data/seed/media.ts`.

To swap in a real clip:

1. Drop the file into `public/media/` (or a subfolder) — anything in `public/` is served as-is and automatically precached for offline use by the service worker.
2. Add a `MediaAsset` entry in `src/data/seed/media.ts` (or wherever you're seeding/editing data):
   - `type`: `'lottie'` (a `.lottie`/`.json` file), `'video'` (`.webm`/`.mp4`, ideally with alpha for compositing over the dark HUD), `'image'`, or `'gif'`.
   - `source`: the public path, e.g. `/media/tuck-planche.webm`.
   - `provenance`: `'verified-demonstration'`, `'licensed-clip'`, or `'illustrative-only'` — this drives the badge shown in the session player, so don't mark AI-generated or unverified footage as a verified demonstration.
3. Set the matching `Exercise.mediaAssetId` to the new asset's `id`.

The player (`src/components/session/MediaAssetPlayer.tsx`) already handles all four types and falls back to the written instructions if `mediaAssetId` is unset or the asset fails to resolve — nothing else needs to change. Since the seed only runs once (on first launch, when the `skills` table is empty), test new assets against a fresh IndexedDB (clear site data, or bump a dev-only seed-reset) rather than editing an already-seeded device.

## Project structure

- `src/types/` — the persisted data model (Skill, Level, Exercise, MobilityRoutine, Session, SetLog, ProgressEntry, MediaAsset).
- `src/db/database.ts` — the Dexie schema.
- `src/data/seed/` — seed content for the three template skills, mobility routines, and demo media.
- `src/lib/` — pure logic: session-queue building, the progression/unlock engine, the weekly scheduler and deload rules, streak/projection math, backup export/import.
- `src/store/` — Zustand stores for the live session player and app settings.
- `src/screens/` + `src/components/` — the UI, organized by screen.

## Known simplifications

- Reps-based exercises log the prescribed target rather than an actual counted rep count (no manual rep-counter UI yet).
- The weekly scheduler uses a fixed 7-day template (4 skill days, 1 mobility day, 2 rest days) rather than a fully authored 6-month phase-by-phase curriculum.
- "Units" (imperial/metric) from the original spec isn't implemented — nothing in the current data model (seconds, reps) is unit-dependent.
