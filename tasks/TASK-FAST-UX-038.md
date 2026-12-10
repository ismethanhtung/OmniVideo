# TASK-FAST-UX-038: Free-Fly Camera Mode, Organic Curved River & Coastline, 20 Distinct Crafted 3D World Entities (incl. Roaming Dogs, Cats, Windmill, Ferris Wheel, Balloon, Campfire) & Richer Expressions

## Metadata
- **Task ID**: `FAST-UX-038`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Doodle Studio`
- **Target Version**: `0.11.115`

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
1. Fix the camera feeling "stuck in the alley" by adding a **1-click Drag Mode toggle (`Xoay 360°` vs `Bay tự do`)** so left-click drag can pan/fly anywhere across the map effortlessly, plus `WASD`/Arrows and District Presets.
2. Replace the straight river and straight coastline with **multi-segment organic winding S-curve river** and **curved bay & headland coastline** with matching curved waves.
3. Add **20 distinct, crafted 3D world entities** including **roaming 3D dogs & cats**, swimming ducks, rotating windmill, rotating Ferris wheel, hot air balloon, clock tower, café with umbrellas, beach umbrellas & chairs, flickering campfire, park gazebo, plaza fountain, hillside cabin with chimney smoke, wooden fence, bus stop, coastal rocks, moored fishing boat, and cycling traffic lights.
4. Add **`crying`** (streaming tears) and richer expressive variety to `SketchFace3D.tsx` & `freeAgents.ts`.

## Scope
- **In Scope**:
  - `src/lib/doodle/worldSim.ts` & `src/components/doodle/world/SketchFace3D.tsx` (add `crying` expression).
  - `src/lib/doodle/freeAgents.ts` (add `FreeAnimalAgent` for roaming 3D dogs, cats, and swimming ducks).
  - `src/components/doodle/world/NatureWorld3D.tsx` (curved winding river, curved bay coastline, and 20 distinct crafted 3D entities).
  - `src/components/doodle/ClassroomFilmStage.tsx` (add `dragMode: "orbit" | "fly"` toggle, render roaming animals & 20 entities).
  - Unit tests, version bump (`0.11.115`), and changelog.

## Acceptance Criteria
1. Users can switch between `Xoay 360°` and `Bay tự do` with 1 click to fly anywhere across the map using left-click drag.
2. River and coastline render as multi-segment organic curves rather than straight rectangles.
3. 20 distinct 3D entities (including roaming dogs/cats/ducks, windmill, Ferris wheel, hot air balloon, campfire, fountain, café, cabin, traffic lights, etc.) render cleanly with depth sorting.
4. `crying` expression renders with streaming tears, and unit tests + `npm run guard:version` pass at `0.11.115`.

## Technical Plan
1. Add `crying` mood to `worldSim.ts` and `SketchFace3D.tsx`.
2. Add `FreeAnimalAgent` (dogs, cats, ducks) to `freeAgents.ts`.
3. Upgrade `NatureWorld3D.tsx` with curved river/coastline and all 20 distinct 3D entities.
4. Add `dragMode` toggle and animal rendering to `ClassroomFilmStage.tsx`.
5. Run tests, `tsc`, bump version, update changelog.

## Test Plan
- `npx vitest run src/lib/doodle/freeAgents.test.ts src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts`
- `npm run guard:version`

## Test Evidence
- `npx vitest run src/lib/doodle/freeAgents.test.ts src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts`: **5 files, 22 tests passed**.
- `npx tsc --noEmit` (filtered to updated 3D world files): **0 errors**.
- `npm run guard:version`: **OK** at version `0.11.115`.

## Residual Risks
- None.
