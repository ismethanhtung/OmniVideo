# TASK-FAST-UX-040: Detailed 3D Articulated Train System (Track Loop, Steel Truss River Bridge, Mountain Tunnel, Vintage Station, Steam Locomotive & Passengers Inside Carriages)

## Metadata
- **Task ID**: `FAST-UX-040`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Doodle Studio`
- **Target Version**: `0.11.119`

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
Build a carefully engineered, richly detailed 3D Railway & Articulated Train system inside the unified Open-World 3D map featuring:
1. A smooth closed 3D Catmull-Rom railway loop traversing the Coastline, Pine Hills, **Mountain Tunnel (with stone arch portals & real tunnel occlusion)**, **3D Steel Truss Railway Bridge over the winding river**, Northern Foothills, and a **Vintage Train Station Platform**.
2. A **4-car articulated 3D train** using true oriented 3D boxes (`projectOrientedBox`) that rotate smoothly around curves and slopes: a **Locomotive** (brass chimney, animated billowing 3D steam puffs, glowing night headlight cone, driver) + **3 Passenger Carriages** (vintage livery, roof vents, accordion couplers, undercarriage wheels, glowing windows with **visible expressive stickman passengers inside**, and sun-cast shadows).
3. Two new camera presets: **`Theo Tàu Hỏa`** (live tracking camera following the train!) and **`Cầu Sắt & Hầm Tàu`**.

## Scope
- **In Scope**:
  - `src/lib/doodle/train3d.ts` (closed 3D Catmull-Rom spline with arc-length table, `sampleTrainTrack`, `projectOrientedBox`, tunnel/bridge/station definitions).
  - `src/components/doodle/world/TrainWorld3D.tsx` (track rails/sleepers, mountain tunnel + hill + portals, steel truss river bridge, vintage station, 4-car articulated train with steam, night headlight cone, and passengers inside windows).
  - `src/lib/doodle/classroom3d.ts` & `src/components/doodle/ClassroomFilmStage.tsx` (add `train-follow` & `train-bridge` presets, render train system).
  - Unit tests (`src/lib/doodle/train3d.test.ts`), version bump (`0.11.117`), and changelog.

## Acceptance Criteria
1. Track forms a smooth closed 3D loop crossing the winding river on a 3D Steel Truss Bridge and passing through a 3D Stone Mountain Tunnel.
2. All 4 train cars follow the curved 3D track at exact spacing with smooth heading rotation, enter/hide cleanly inside the tunnel, and re-emerge with animated steam puffs.
3. Passenger carriages display glowing windows with visible expressive stickman passengers inside.
4. `Theo Tàu Hỏa` camera smoothly tracks the live moving train across all regions.
5. Unit tests pass, `tsc` has 0 errors, and `npm run guard:version` passes at `0.11.117`.

## Technical Plan
1. Create `src/lib/doodle/train3d.ts` with spline sampling, arc-length parameterization, tunnel detection, and `projectOrientedBox`.
2. Create `src/components/doodle/world/TrainWorld3D.tsx` rendering the track, bridge, tunnel, station, and 4-car train with passengers.
3. Add `train-follow` & `train-bridge` presets in `classroom3d.ts` and integrate into `ClassroomFilmStage.tsx`.
4. Add unit tests in `train3d.test.ts`, bump version to `0.11.117`, update changelog, and verify.

## Test Plan
- `npx vitest run src/lib/doodle/train3d.test.ts src/lib/doodle/freeAgents.test.ts src/lib/doodle/worldSim.test.ts src/lib/doodle/classroom3d.test.ts`
- `npm run guard:version`
