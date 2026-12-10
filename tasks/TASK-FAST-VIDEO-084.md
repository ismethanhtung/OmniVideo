# TASK-FAST-VIDEO-084: Upgrade `ep7` Shot 7 (Work / Grandma / Tokyo Sushi Montage) to Cinema-Grade Detail

## Metadata
- **Task ID**: `FAST-VIDEO-084`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Version**: `0.11.103`

## Goal
Significantly elevate the visual craft, micro-details, lighting, and character animation of Shot 7 ("Người ta dịch chuyển đi làm, về thăm bà ngoại, thậm chí sang nửa kia thế giới ăn trưa.") in `animated-shorts/src/ep7/shots.tsx` to match and exceed the reference film quality.

## Acceptance Criteria
1. **Sub-scene 1 (`WORK` Office)**: Add glass window & ceiling light shafts, detailed `Q3 GOALS` whiteboard (rising green chart + sticky-note Kanban grid + marker tray), 3-drawer rolling filing cabinet, potted snake plant, desktop monitor & keyboard, animated wall clock, swivel chair, and smooth character walk-out from `WORK` pod with steam.
2. **Sub-scene 2 (`GRANDMA` Living Room)**: Add patterned vintage wallpaper, wooden wainscoting, concentric red-and-gold Persian rug, framed portraits, wooden cuckoo clock with swinging pendulum & weights, wooden table with steaming dish, and joyful animated greeting between protagonist and Grandma.
3. **Sub-scene 3 (`寿司 SUSHI` Counter)**: Add cedar slatted wall, glowing swaying lantern, detailed wooden menu plaques (`サーモン ¥240` with salmon stripes, `エビ ¥300` with shrimp tail), backlit blue aquarium tank with swimming fish & bubbles, soy sauce bottle, green tea cups, sliding conveyor sushi dome with animated steam, bar stools, and synchronized eating animation.
4. **Verification**: Zero TypeScript errors in `ep7/shots.tsx`, all animated-shorts Vitest tests pass, `npm run guard:version` passes at `0.11.103`.

## Test Plan
- `npx vitest run src/lib/animated-shorts/style-skills.test.ts src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npm run guard:version`
