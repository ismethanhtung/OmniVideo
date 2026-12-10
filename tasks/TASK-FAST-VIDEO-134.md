# TASK-FAST-VIDEO-134 - Engine v3.1 High-Concept 3D Props & 21 Living Animated `<PsychologyConceptPlate>` Book-Plate Motifs

## Metadata
- **ID**: `FAST-VIDEO-134`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (engine)`
- **Created**: `2026-12-08`

## Goal
Extend OmniVideo's 3D Stickman Cinema shared engine (`animated-shorts/src/engine/ling/fx2d.tsx` & `decor3d.tsx`, synced byte-for-byte with `.agents/skills/video-style-3d-stickman-cinema/references/`) to v3.1 for the 7-episode philosophical & psychological Auteur batch (`ep46`..`ep52`):
1. **21 Living Animated `<PsychologyConceptPlate>` Figurative Motifs (`fx2d.tsx`)**:
   - `ep46`: `"gyges-invisible-ring"`, `"panopticon-dark-switch"`, `"inner-compass-lantern"`
   - `ep47`: `"mimetic-triangle-gaze"`, `"proximity-balcony-glare"`, `"own-horizon-window"`
   - `ep48`: `"ninety-nine-white-bricks"`, `"villain-single-candle"`, `"healthy-thorn-boundary"`
   - `ep49`: `"marionette-office-theater"`, `"exhaustion-status-badge"`, `"unplugged-clock-exit"`
   - `ep50`: `"glass-elevator-unmasking"`, `"magnifying-crown-core"`, `"unguarded-steward-key"`
   - `ep51`: `"hundred-innocent-pebbles"`, `"diluted-guilt-shield"`, `"one-hand-stops-stone"`
   - `ep52`: `"wald-red-bullet-plane"`, `"glass-floor-graveyard"`, `"map-of-silent-wrecks"`
2. **5 High-Concept 3D Metaphor & Architectural Props (`decor3d.tsx`)**:
   - `SurveillanceCameraProp` (bracket, armored housing, lens barrel, active red status LED)
   - `MonumentalBalanceScale3D` (central brass/iron pillar, pivoting cross-beam, chains, suspended pans with stacked white bricks, black pebble, or flickering warm candle)
   - `GlassElevatorCar3D` (panoramic framed glass cabin, brass handrails, sliding glass doors `doorOpen` 0..1, floor dial ticks, exterior guide rails)
   - `MarionetteStrings3D` (wooden theatrical X-control bar overhead + taut ink puppet strings that slacken/retract as `cutProgress` 0..1)
   - `VintageBomberModel3D` (gouache/ink twin-propeller WWII bomber with fuselage, wings, twin nacelles, spinning props, tailplane, crimson bullet-mark discs `showRedHits`, and fractured wing geometry `brokenWing`)
3. **Integration & Governance Shepherd**: Register `Episode46`..`Episode52` in `animated-shorts/src/Root.tsx` once verified, run full TypeScript + Auteur verification suite across `ep46`..`ep52`, bump app version to `0.11.149`, and pass `npm run guard:version`.

## Acceptance Criteria
1. All 21 new `<PsychologyConceptPlate>` motifs render multi-layered figurative stickman & object metaphors continuously animated by `frame`, `prog`, `wob`, `boilStep`, and `t` (zero static abstract circles).
2. All 5 new `decor3d.tsx` components export cleanly with exact TypeScript prop interfaces, zero `<coneGeometry>` light triangles, and preserve all existing exports.
3. `animated-shorts/src/engine/ling/fx2d.tsx` and `decor3d.tsx` match `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx` and `decor3d.tsx` byte-for-byte.
4. Full TypeScript check (`tsc --noEmit`) and all episode verification suites pass cleanly.

## Test Plan
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- Byte-for-byte `cmp` sync verification on `fx2d.tsx` and `decor3d.tsx` against `.agents/skills/video-style-3d-stickman-cinema/references/`.
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep46..ep52` & `node animated-shorts/scripts/test-ep46..52.mjs` + `npm run guard:version`.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`: `0` TypeScript errors across `Root.tsx`, `fx2d.tsx` (`2,905 LOC`), `decor3d.tsx` (`2,240 LOC`), and all episodes (`ep12`..`ep52`).
- Byte-for-byte `cmp -s` sync verified between `animated-shorts/src/engine/ling/{fx2d,decor3d}.tsx` and `.agents/skills/video-style-3d-stickman-cinema/references/{fx2d,decor3d}.tsx`.
- Exercised & certified by independent verifiers (`@verifier-a` & `@verifier-b`) across all 7 Auteur v3.1 episodes (`ep46`..`ep52`, `19,819 LOC` / `18,233` code lines across `setsAct1..4.tsx`, `77` `cam.waypoints` spline shots, `51` `choreographPath` sequences, `58` `<CarriedProp>` locks, `21` living animated `<PsychologyConceptPlate>` motifs, `0` hats, `0` clipping); `npm run guard:version` passed at `0.11.149`.
