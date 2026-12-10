# TASK-FAST-VIDEO-127 - True-to-Life Architectural & Vehicular Realism Overhaul of `ep39` (Authentic Pierced-Window City Bus Exterior & Interior Matching `2.mp4 @1:38`, Real Spoked Bicycles, Realistic Stairwell, Hand-Held Dome Umbrellas & Zero Fake Cones/Props)

## Metadata
- **ID**: `FAST-VIDEO-127`
- **Status**: `Done`
- **Target Phase**: `Phase Real-World Architectural & Prop Craftsmanship (Engine v2.14)`
- **Owner**: `AI Agent`
- **Created**: `2026-12-07`

## Goal
Eliminate every fake, toy-like, or half-baked prop and architectural shortcut across all 21 3D shots of `ep39` — starting with a ground-up rebuild of **every city bus scene (`S01`, `S02`, `S13`, `S19`, `S24`)** modeled with true real-world transit anatomy and `public/video/2.mp4 @1:38` fidelity:
1. **Authentic City Bus Interior (`S02`, `S13`, `S19` — `2.mp4 @1:38` parity)**:
   - Open center corridor aisle (`x ≈ -0.35..+0.45`) — **ZERO park bench blocking the middle of the bus!**
   - True **pierced panoramic side windows** (lower waist wall + slim mullions + upper roof cove + translucent rain-streaked glass + **real 3D exterior city buildings, streetlamps, and trees passing outside in optical DOF** — ZERO solid poster-rectangles with flat circles!).
   - Left-wall 2-seat transit bench (`S02` so Hero & Stranger sit side-by-side naturally by the left window while leaving the center aisle + right-side seat rows open!) with divided ergonomic seat cushions, contoured backrests/headrests, and corner aisle grab-handles.
   - Authentic **hollow triangular transit hand-straps (`▽` open triangle grips on thin straps)** hanging from overhead rails, vertical stainless-steel stanchion poles with clamped red `STOP` bell boxes, driver cab partition + farebox in depth, and glazed double-leaf exit doors (`S13`) opening onto the real night street.
2. **Authentic City Bus Exterior (`S01`, `S24`)**:
   - Real city transit bus silhouette: raked front windshield + illuminated route headsign box, wheel-arch mudguards + multi-rim tires (front & rear axles), side mirrors, wiper blades, pierced side windows revealing interior seats & warm ceiling light, and glazed folding transit doors with steps (unblocking the hero in `S01`).
3. **Full 21-Shot Realism Sweep Across `ep39`**:
   - Replace all 4 solid-disc "Flintstone bicycles" (`S16, S17, S22, S24`) with a **true spoked 3D bicycle helper** (hollow `torusGeometry` rubber tires, metal rims, crossed wire spokes, diamond tubular frame, front fork, handlebars, saddle, crank/pedals).
   - Rebuild **`S05` Apartment Stairwell** with a realistic split-landing return flight (never climbing into a dead flat wall!) and a **true pierced recessed stairwell window** showing night apartment towers & moonlight.
   - Rebuild **`S06` Broken Umbrella** & **`S16` Shared Rain Umbrella** as **real curved ribbed dome umbrellas** (`SphereGeometry` canopy + curved J-handle actually held in the character's hand, `S16` staged at an unsheltered rainy bus-stop sign pole where sharing an umbrella makes 100% real-world sense, and zero hard-edged `<coneGeometry>` fake light triangles in `S06, S17, S23`).
   - Rebuild **`S17` Apartment Vestibule** with a real warm-lit recessed glass-framed stairwell doorway & wall lantern so the resident's silhouette is crisp and grounded, and **`S22` Book-Exchange Cabinet** with a glazed frame revealing the row of colorful books inside.

## Acceptance Criteria
1. All 21 3D stills (`s01.png`..`s24.png`) inspected individually at `1920×1080` via `read_file` confirm 100% believable, carefully crafted real-world vehicles, architecture, and props (zero center-aisle bus benches, zero painted dot-windows, zero solid-disc bikes, zero floating unheld umbrellas, zero hard light-cones, zero dead-end stairs).
2. `ep39` passes `tsc --noEmit`, `verify-auteur-standard.mjs ep39` (`>= 600L` & `>= 500` code lines in all 4 `setsAct1..4.tsx`), `test-ep39.mjs`, Vitest `14/14`, and `npm run guard:version`.

## Test Plan
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep39`
- `node animated-shorts/scripts/test-ep39.mjs`
- Full `1920×1080` visual inspection of re-rendered `s01, s02, s05, s06, s08, s11, s13, s16, s17, s18, s19, s21, s22, s23, s24` + stitched `ep39_preview_act1_2.png` & `ep39_preview_act3_4.png`.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`: `0` TypeScript errors.
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep39`: `OK for ep39: setsAct1.tsx=840L (772 code), setsAct2.tsx=627L (565 code), setsAct3.tsx=703L (638 code), setsAct4.tsx=677L (612 code)` (`2,847 LOC` total).
- `node animated-shorts/scripts/test-ep39.mjs`: `ALL CHECKS PASSED` (including Engine v2.14 byte-for-byte `decor3d.tsx` sync, zero `<coneGeometry>` light triangles, `<TransitHandStrap>`, `<VintageBicycleProp>`, hand-locked `<DomeUmbrellaProp>`, and open-aisle transit bus geometry).
- Regression & Vitest suites: `test-ep32.mjs`, `test-ep34.mjs`, `test-ep38.mjs`, `test-ep40.mjs`, and `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` (`14/14` passed).
- Full `1920×1080` visual verification across all re-rendered stills (`s01.png`..`s24.png`) and stitched contact sheets (`ep39_preview_act1_2.png`, `ep39_preview_act3_4.png`).
