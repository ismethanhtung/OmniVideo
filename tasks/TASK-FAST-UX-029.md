# TASK-FAST-UX-029 - Near-Fullscreen Shot Lightbox & Left/Right Navigation in Animated Shorts Studio

## Metadata
- **ID**: `FAST-UX-029`
- **Status**: `Done`
- **Target Phase**: `Animated Shorts Studio UX`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Upgrade the shot & preview-sheet lightbox modal in `src/features/animated-shorts/animated-shorts-panel.tsx` so clicking a shot opens a near-fullscreen (`96vw × 94vh`) viewer with Left/Right on-screen buttons and `ArrowLeft`/`ArrowRight`/`Escape` keyboard navigation.

## Acceptance Criteria
1. Clicking a shot still (or preview sheet) opens a near-fullscreen lightbox (`w-[96vw] h-[94vh]`) with the image scaling to fill the available viewport (`h-full w-full object-contain`).
2. Clicking the Left/Right arrow buttons or pressing `ArrowLeft`/`ArrowRight` switches immediately to the previous/next shot still (or preview sheet), wrapping smoothly across ends; `Escape` closes the lightbox.
3. Unit tests in `src/features/animated-shorts/animated-shorts-panel.test.ts` cover happy paths, wrap-around, edge/invalid inputs, and UI wiring.

## Test Plan
- `npx vitest run src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npx tsc --noEmit`
- `npm run guard:version`

## Test Evidence
- `npx vitest run src/features/animated-shorts/animated-shorts-panel.test.ts`: `6/6` tests passed (near-fullscreen lightbox UI wiring + `getNavigableShotIds`, `stepLightboxShotId`, `stepLightboxSheet` happy paths, wrap-around, and empty/invalid edge cases).
- `npx tsc --noEmit`: `0` errors in `src/features/animated-shorts/*`.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.150`).
