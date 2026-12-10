# TASK-FAST-VIDEO-093: Reusable `engine/ling/` Character & Props Library (Organic Hand-Drawn Head, Continuous Facial Morphing, Fluid Pose Blending) + Character Motion Showcase (`ep14`) + Skill Update

## Metadata
- **Task ID**: `FAST-VIDEO-093`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / 3D Stickman Cinema Engine`
- **Target Version**: `0.11.125`

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Reusable `engine/ling/` library (`faceRig.ts`, `poseRig.ts`, `OrganicStickman3D.tsx`, `props3d.tsx`) built
- [x] Character Motion & Expression Showcase (`ep14`) rendered & visually verified
- [x] Skill `video-style-3d-stickman-cinema` updated with new modular engine & references
- [x] Changelog updated & version guard passed
- [x] Done

## Goal
1. Build a reusable modular component library in `animated-shorts/src/engine/ling/` modeled closely on `public/video/3.mp4`:
   - **Organic Hand-Drawn 3D Head**: Sculpted subtle non-circular silhouette (vertex-displaced organic oval/cheek contour + squash-and-stretch) so it looks hand-drawn by an artist rather than a sterile CAD circle.
   - **Continuous Parametric Facial Morphing (`faceRig.ts`)**: Smooth float-interpolated eyebrows, eyelids, eye gaze, pupils, mouth smile/open/wave, blush, sweat, and tears — zero abrupt mood snaps!
   - **Fluid Pose Blending (`poseRig.ts`)**: Smooth joint-by-joint interpolation across expressive presets (`idle`, `wakeStretch`, `yawn`, `shrug`, `thinkScratch`, `wave`, `slumpTired`, `jumpJoy`, `liePhoneBed`, `walk`) with breathing & squash-and-stretch.
   - **Reusable 3D Props (`props3d.tsx`)**: Pre-built zero-Z-fighting props (`PolaroidWallProp`, `WindowSkyProp`, `FloorLampProp`, `SteamingMugProp`, `PhoneProp`).
2. Render a dedicated 22-second Character Motion & Expression Showcase video (`ep14`) demonstrating waking-up stretch, continuous facial morphing, fluid body language, and lying-on-bed phone acting.
3. Update `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` and `references/` immediately per the user's continuous skill-update rule.
