# TASK-FAST-VIDEO-083: Build Pure-2D Vector Cinema Engine (Stick Cinema), Full 53s Teleportation Cover (`ep7`), and Reusable Skill (`video-style-vector-cinema`)

## Metadata
- **Task ID**: `FAST-VIDEO-083`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Version**: `0.11.102`

## Goal
Faithfully recreate the cinematic 100%-code 9:16 2D vector animation style from the user's reference (`What-If-Humans-SnapYT.App.mp4` — Teleportation Paradox, 53s) with film-grade smooth character kinematics, micro-expressions, multi-layer gradient lighting, atmospheric depth, and package it as a reusable Video Style Skill (`video-style-vector-cinema`) with visual character/prop reference assets.

## Acceptance Criteria
1. **Reusable 2D Vector Cinema Engine (`animated-shorts/src/engine/VectorCinema.tsx`)**:
   - Articulated 2-bone IK stick-capsule character rig (`VectorCharacter`) with smooth walk/step/sit/idle cycles, breathing bob, head tilt, micro-expressions (blink, eye-dart, eyebrow angles, 10+ moods: neutral, grin, happy, puzzled, frown, shock, suspicious, terrified, smug, closed), hats/hairstyles (spiky crown, blue cap, yellow cap, grandma bun+glasses, pilot cap, orange hoodie), ID badge clip, and props (phone, coffee cup, cardboard sign).
   - Iconic **Glass Teleportation Pod (`TeleportPod`)** with brushed metallic header/base, dynamic LED screen, curved glass specular reflections, cyan inner glow, animated scanline curtain, dissolution/materialization beam particles, steam puffs, and glitch lightning arcs.
   - Cinematic **Environments & Atmospheric Layers**: New York daylight skyline + sunlit puff trees + yellow taxi + fire hydrant, Tokyo neon twilight skyline + Tokyo Tower + crescent moon + sakura trees + bokeh orbs + crosswalk + sushi shop (`すし 寿司`), Massive Red-Lit Terminal Hall with perspective pod rows & LED counter, Empty Airport Departures Board, Office/Grandma/Sushi rapid montage, Night Rain Streetlamp Spotlight + wooden bench, Conspiracy Corkboard with Polaroids & red string, Classified Blueprint Schematic (`TELEPORT MK II`) with binary arc & 3D bio-ink printer, Horizontal & Vertical Split-Screens with `REAL ME` ID cards, Midnight Graveyard with floating ghost soul, and Smartphone 5-Star Rating UI.
   - Smooth 2D camera rig (pan, zoom, rack-zoom, glitch shake) and viral bold white-on-black-stroke word-synced captions (0% WebGL — ice-cold on M1 Air 8GB).
2. **Full 53s Cover Episode (`ep7`)**:
   - Complete 15-shot, ~53s 9:16 episode (`animated-shorts/episodes/ep7.txt`, `animated-shorts/src/ep7/Episode.tsx`, registered in `Root.tsx` as `Short7`, `Shot7`, `Stills7`) covering every single beat of the Teleportation Paradox story.
3. **Packaged Style Skill (`video-style-vector-cinema`)**:
   - `.agents/skills/video-style-vector-cinema/SKILL.md`, `style.json`, `preview.svg`, and canonical reference sheets in `assets/` (`protagonist-sheet.svg`, `teleport-pod-sheet.svg`) discoverable by `listVideoStyleSkills()` and shown in the **Kho** tab.
4. **Tests & Release Hygiene**:
   - Update `src/lib/animated-shorts/style-skills.test.ts` to verify `video-style-vector-cinema` discovery and asset resolution.
   - Pass Vitest suite + `npm run guard:version` with version `0.11.102` and changelog entry.

## Test Plan
- `npx vitest run src/lib/animated-shorts/style-skills.test.ts src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `cd animated-shorts && npx tsc --noEmit` (verify zero TypeScript errors across all Remotion scenes/engine)
- `npm run guard:version`
