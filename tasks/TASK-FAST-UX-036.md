# TASK-FAST-UX-036: Endless World Fix, Free-Roam Camera Pan, Physically Accurate Convex-Hull Sun Shadows, Studio Toolbox & Reference-Faithful Stickman Rig

## Metadata
- **Task ID**: `FAST-UX-036`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Doodle Studio`
- **Target Version**: `0.11.113`

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added/updated
- [x] Docs updated (if impacted)
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## Goal
1. Eliminate the 24-second reset completely (vehicles, clouds, and world clock run endlessly as a continuous living world).
2. Unlock camera target movement anywhere across the `±64` world via Right-drag / Shift-drag panning + `WASD` / Arrow keys.
3. Fix Sun/Moon cast shadows using exact 3D ray-plane projection + 2D Convex Hull (`projectBoxShadowHull`) so shadows anchor flush to object bases and align accurately opposite the Sun/Moon.
4. Add a live **World Studio Toolbox** (line thickness `strokeScale`, hand-drawn wobble, shadow opacity, 24h Sun/Moon, Rain, and NPC expression selector).
5. Rebuild stickman anatomy & expressions in `SketchFace3D.tsx` to match the user's 3 reference images: 2-segment arms, `✕` cross hands, 2-segment legs with horizontal flat feet, proper head-to-body proportions, and 9 rich expressions (`wow`, `anxious`, `angry`, `happy`, `laugh`, `smirk`, `sad`, `tired`, `calm`).

## Scope
- **In Scope**:
  - `src/lib/doodle/world3d.ts` (remove 24s modulo reset from `solveVehicleAtTime`).
  - `src/lib/doodle/worldSim.ts` (implement exact 8-corner ray-plane + Convex Hull `projectBoxShadowHull`, add `anxious` & `smirk` moods).
  - `src/lib/doodle/classroom3d.ts` (support `panOffset` in `solveCamera3D`).
  - `src/components/doodle/world/SketchFace3D.tsx` (2-segment limbs, `✕` hands, flat horizontal feet, 9 reference-faithful expressions, `strokeScale`).
  - `src/components/doodle/world/Tree3D.tsx`, `WorldElevations3D.tsx`, `NpcCrowd3D.tsx`, `ClassroomFilmStage.tsx` (accurate hull shadows, free-roam pan/WASD, collapsible Studio Toolbox, endless world HUD).
  - Unit tests (`worldSim.test.ts`), version bump (`0.11.113`), and changelog.
- **Out of Scope**:
  - WebGL / Three.js dependencies.

## Acceptance Criteria
1. Vehicles, clouds, birds, and NPCs animate continuously past 24s without resetting or teleporting.
2. Users can pan the camera target freely anywhere across the map (Right-drag / Shift-drag / WASD / Arrow keys).
3. `projectBoxShadowHull` projects all 8 corners of a 3D box onto the ground plane along `-sunDir` and returns their convex hull anchored to the object's base.
4. Studio Toolbox lets users adjust stroke thickness (`0.5x`–`2.5x`), sketch wobble, shadow strength, and test NPC expressions live.
5. Stickman characters feature 2-segment arms, `✕` hands, 2-segment legs with horizontal feet, and expressive `wow`/`anxious`/`angry`/`happy`/`smirk`/`sad` faces.
6. All unit tests pass, `tsc` has 0 errors on doodle modules, and `npm run guard:version` passes at `0.11.113`.

## Technical Plan
1. Remove `% FILM_DURATION` in `world3d.ts`; add `panOffset` to `classroom3d.ts`; implement `projectBoxShadowHull` in `worldSim.ts`.
2. Upgrade `SketchFace3D.tsx` with exact 2-segment limbs, `✕` hands, flat feet, and 9 expressions.
3. Update `Tree3D.tsx`, `WorldElevations3D.tsx`, `NpcCrowd3D.tsx`, and `ClassroomFilmStage.tsx` to use exact hull shadows, `strokeScale`/`wobbleScale`, free-roam pan/WASD, and the Studio Toolbox.
4. Add unit tests, bump version to `0.11.113`, update changelog, and verify.

## Test Plan
- `npx vitest run src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts`
- `npm run guard:version`

## Test Evidence
- `npx vitest run src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts src/components/layout/navigation.test.ts src/components/layout/content-router.test.ts`: **6 files, 31 tests passed**.
- `npx tsc --noEmit` (filtered to all modified 3D world files): **0 errors**.
- `npm run guard:version`: **OK** at version `0.11.113`.

## Residual Risks
- None.
