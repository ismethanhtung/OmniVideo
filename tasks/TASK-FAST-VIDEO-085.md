# TASK-FAST-VIDEO-085: Integrate `skill-rick-clips` (`ReachMora 2D Longform` + `Cartoon Short Kit` Motion Engine), Build `ep8` Showcase, and Package `video-style-reachmora-2d` Skill

## Metadata
- **Task ID**: `FAST-VIDEO-085`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Version**: `0.11.104`

## Goal
Extract maximum value from `public/skills/skill-rick-clips` (`reachmora-2d-longform` + `cartoon-short-kit`) by porting the animation physics (`MotionKit.ts`), building a complete Pure-2D 16:9 `ReachMora2D.tsx` engine (0% WebGL, M1-friendly), creating a 12-shot showcase episode `ep8` ("Người Đàn Ông Bán Tháp Eiffel — 2 Lần!"), and packaging `.agents/skills/video-style-reachmora-2d/` with visual reference asset sheets for the **Kho** tab.

## Acceptance Criteria
1. **`animated-shorts/src/engine/MotionKit.ts`**: Port `M.smooth`, `M.easeOut`, `M.easeIn`, `M.back`, `M.anticip`, `M.spring`, `popScale`, `spline`, `idle`, `blinkAt`, `walk` from `cartoon-short-kit/engine/motion.js` with full TypeScript types.
2. **`animated-shorts/src/engine/ReachMora2D.tsx`**: Authentic ReachMora ink-on-paper engine (`#18161B` 6px ink, flat cel fills + 1 hard shadow, `#4C5CA0` night multiply light pools, `ReachMoraPuppet`, `PopLabel`, `RubberStamp` with camera shake, `LocationTag`, `LowerThird`, `RedMarkerRing`, `ThoughtBubble`, `ChapterCard`, `PolaroidFreeze`, `RMTableDesk`, `RMCounter`, `RMChart`, `RMMapRoute`, `RMVersus`, `RMSkyline`, `RMOfficeSet`).
3. **Showcase Episode `ep8`**: Full 12-shot 16:9 episode (`animated-shorts/episodes/ep8/`, `animated-shorts/src/ep8/shots.tsx`, `Episode.tsx`, registered as `Short8`/`Shot8`/`Stills8` in `Root.tsx`) demonstrating every ReachMora shot kind and ending with the signature Polaroid freeze.
4. **Skill Package (`.agents/skills/video-style-reachmora-2d/`)**: `SKILL.md`, `style.json`, `preview.svg`, `assets/puppet-sheet.svg`, `assets/graphics-sheet.svg` discoverable in **Kho** tab.
5. **Tests & Governance**: Update `src/lib/animated-shorts/style-skills.test.ts`, pass Vitest suite + `npm run guard:version` at `0.11.104`.

## Test Plan
- `npx vitest run src/lib/animated-shorts/style-skills.test.ts src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npm run guard:version`
