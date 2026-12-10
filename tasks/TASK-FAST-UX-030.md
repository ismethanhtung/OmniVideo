# TASK-FAST-UX-030 - Refined Lightbox Size, Default-Open Individual Stills Grid & Global `DomeUmbrellaProp` Head-Clearance Fix

## Metadata
- **ID**: `FAST-UX-030`
- **Status**: `Done`
- **Target Phase**: `Animated Shorts Studio UX & Engine v3.1`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
1. Dial Animated Shorts Studio shot/sheet lightbox down slightly to a comfortable cinema size (`h-[82vh] w-[84vw] max-w-[1220px]`).
2. Default the individual 24/24 scenes grid (`showIndividualStills`) to `true` so it opens automatically.
3. Fix `DomeUmbrellaProp` in `animated-shorts/src/engine/ling/decor3d.tsx` (+ sync `references/decor3d.tsx`) so the umbrella canopy rim ALWAYS clears a stickman's head top (`y = 1.675m`) by `>= 8.5 cm`, eliminating head-through-canopy clipping/see-through illusion across all episodes (`ep39`..`ep52`+).

## Test Plan & Evidence
- `npx vitest run src/features/animated-shorts/animated-shorts-panel.test.ts`: `6/6` passed.
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`: `0` errors.
- Re-rendered `ep52` Shot 1 (`Stills52 --frames=0-0`) and visually verified zero head-canopy clipping + clean smooth umbrella cloth.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.151`).
