# TASK-FAST-VIDEO-088: Three.js + Remotion (@remotion/three) Proof-of-Concept Demo Matching `public/video/2.mp4` Style (`ep11`)

## Metadata
- **Task ID**: `FAST-VIDEO-088`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / Animated Shorts 3D Toon`
- **Target Version**: `0.11.120`

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests / visual verification completed
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## Goal
Build a high-craft **Three.js + Remotion (`@remotion/three`)** 16:9 proof-of-concept demo (`ep11`, ~18s, 4 shots) replicating the visual signature of `public/video/2.mp4` (*灵魂手术刀Ling*):
1. **3D Cel-Shaded Stickman (`LingStickman3D`)**: 3D spherical head receiving real Three.js directional/point lighting (curved half-face shadow), crisp inverted-hull ink outline, dynamic high-res CanvasTexture facial expressions (`calm`, `happy`, `laugh`, `anxious`, `sad`, `wow`, `angry`, blinking, tears/sweat), and articulated 2-segment 3D limbs with `✕` hands and flat feet.
2. **Low-Poly Ink-Outlined Mini-Diorama Sets**:
   - **Shot 1 — Subway Platform**: tiled floor with yellow safety line, sliding subway doors, warm train interior, fluorescent ceiling strips, and real DOF foreground blur.
   - **Shot 2 — Cozy Warm Bedroom**: bed, sofa, coffee table with steaming ramen bowl & laptop, Polaroid wall + warm fairy lights, tall floor lamp, night city window, smooth camera push-in.
   - **Shot 3 — Late-Night Phone Glow**: dynamic warm-to-cold lighting transition where floor lamp dims and icy-blue smartphone PointLight uplights the stickman's anxious face.
   - **Shot 4 — 2D Motion Typography Interlude**: muted watercolor paper texture, minimalist rooftop silhouette sketch, and editorial typography.
3. Render visual preview stills for every shot, inspect and polish, and export `animated-shorts/episodes/ep11/out/episode_11_demo.mp4`.

## Scope
- **In Scope**:
  - `animated-shorts/src/ep11/LingStickman3D.tsx`
  - `animated-shorts/src/ep11/sets.tsx`
  - `animated-shorts/src/ep11/Episode.tsx`
  - `animated-shorts/src/Root.tsx` (register `Short11`, `Shot11`, `Stills11`)
  - `animated-shorts/episodes/ep11/out/episode_11_demo.mp4` + preview stills
  - Version bump (`0.11.120`) & changelog.

## Acceptance Criteria
1. All 4 shots render cleanly with zero Three.js/Remotion errors and crisp ink outlines, real 3D half-face shadows, and DOF.
2. Visual inspection of rendered stills confirms faithful color mood, lighting contrast, and character proportions matching `public/video/2.mp4`.
3. Final MP4 (`episode_11_demo.mp4`) renders cleanly on MacBook Air M1.
4. `npm run guard:version` passes.

## Test Plan
- Render preview stills via `npx remotion render src/index.ts Stills11 ... --sequence` and inspect PNGs.
- Render full `Short11` MP4 via `npx remotion render src/index.ts Short11 ...`.
- Run `npx tsc --noEmit` in `animated-shorts/` and `npm run guard:version` in repo root.
