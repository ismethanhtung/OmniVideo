# TASK-FAST-UX-037: Vast Nature Expansion (Mountains, River & Bridge, Pine Hills, Coastline, Waves & Lighthouse), Free-Roaming AI NPCs/Vehicles & Cinematic Color Redesign

## Metadata
- **Task ID**: `FAST-UX-037`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Doodle Studio`
- **Target Version**: `0.11.114`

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
1. Expand the 3D Open World to a vast `±105` continent featuring **Northern Mountains**, **Pine Hills with 3D tiered conifer forest**, a **Winding River with a 3D Arched Bridge & Wooden Boat**, and a **Southern Sandy Beach & Ocean with Animated Rolling Waves, Wooden Pier, Sailboat & Rotating-Beam Coastal Lighthouse**.
2. Replace scripted loops with **stateful Free-Roaming Autonomous AI** for both **NPCs** (randomly wandering anywhere across land, pausing, chatting, reacting to rain) and **Vehicles** (randomly choosing turns at road intersections with night headlights).
3. Redesign the entire world's color palette from bright gamey/toy tones into a refined, **cinematic architectural-ink / Studio Ghibli muted palette** (olive-sage meadows, weathered charcoal asphalt, Nordic teal-navy ocean, warm travertine/terracotta plaster, forest cedar pines).

## Scope
- **In Scope**:
  - `src/lib/doodle/freeAgents.ts` (stateful free-roam NPC wander AI + intersection-turning vehicle AI).
  - `src/components/doodle/world/NatureWorld3D.tsx` (3D mountains, pine hills + tiered pines, river + arched bridge + boat, beach + animated ocean waves + pier + lighthouse + sailboat).
  - `src/lib/doodle/world3d.ts`, `classroom3d.ts`, `worldSim.ts` (cinematic color palette redesign, expanded `±105` world, new nature camera presets).
  - `src/components/doodle/world/Tree3D.tsx`, `WorldElevations3D.tsx`, `ClassroomFilmStage.tsx` (integrate NatureWorld3D, stateful freeAgents, refined cinema palette).
  - Unit tests (`src/lib/doodle/freeAgents.test.ts`), version bump (`0.11.114`), and changelog.
- **Out of Scope**:
  - WebGL / Three.js dependencies.

## Acceptance Criteria
1. World includes 3D northern mountains, pine hills with tiered 3D pine trees, a river crossed by a 3D arched bridge + boat, and a southern beach/ocean with animated wave crests, pier, sailboat, and lighthouse with night beacon.
2. NPCs wander freely to random destinations (walk / idle / change mood) and vehicles autonomously turn at road intersections without fixed loops.
3. All terrain, water, road, building, tree, and car colors use the refined cinematic architectural-ink palette.
4. Unit tests pass, `tsc` has 0 errors on doodle modules, and `npm run guard:version` passes at `0.11.114`.

## Technical Plan
1. Create `src/lib/doodle/freeAgents.ts` with stateful NPC wander AI and road-graph vehicle AI.
2. Create `src/components/doodle/world/NatureWorld3D.tsx` for mountains, pine forest, river/bridge/boat, beach/ocean/waves/pier/lighthouse.
3. Redesign palette in `world3d.ts`, `Tree3D.tsx`, `WorldElevations3D.tsx`, and `classroom3d.ts` (add nature camera presets).
4. Wire `NatureWorld3D` and stateful `freeAgents` into `ClassroomFilmStage.tsx`.
5. Add unit tests, bump version to `0.11.114`, update changelog, and verify.

## Test Plan
- `npx vitest run src/lib/doodle/freeAgents.test.ts src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts`
- `npm run guard:version`

## Test Evidence
- `npx vitest run src/lib/doodle/freeAgents.test.ts src/lib/doodle/worldSim.test.ts src/lib/doodle/sketch3d.test.ts src/lib/doodle/alley3d.test.ts src/lib/doodle/classroom3d.test.ts src/components/layout/navigation.test.ts src/components/layout/content-router.test.ts`: **7 files, 34 tests passed**.
- `npx tsc --noEmit` (filtered to nature / freeAgents / classroom3d modules): **0 errors**.
- `npm run guard:version`: **OK** at version `0.11.114`.

## Residual Risks
- None.
