# TASK-FAST-UX-039: Cinematic Multi-Layer Parallax Rain & 3D Ground Splash Ripples

## Metadata
- **Task ID**: `FAST-UX-039`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Doodle Studio`
- **Target Version**: `0.11.116`

## Goal
Replace the flat uniform rain lines and floating 2D ovals in `RainWeatherOverlay` with a **3-layer parallax rain system** (far mist streaks, mid crisp streaks, near foreground streaks) + soft atmospheric rain haze + **real 3D-projected ground splash ripples** on `y = 0.02`.

## Acceptance Criteria
1. Rain renders with 3 depth-layered parallax streak speeds/thicknesses and natural pseudo-random spacing.
2. Atmospheric rain haze uses a smooth gradient instead of a flat dark box.
3. Ground splashes project onto `y = 0.02` in 3D space around the camera target.
4. `tsc`, `vitest`, and `npm run guard:version` pass at `0.11.116`.
