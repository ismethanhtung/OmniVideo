---
name: video-style-3d-toon
description: >-
  Create a 3D Toon World Animated Short (9:16) with procedural Three.js 3D sets, ink outlines, ACES filmic lighting, drawn 2D expressive cartoon characters (Toon), smooth gliding cameras, Piper/Kokoro voice, and M1-friendly Draft/Balanced/Final quality presets.
---

# Video Style Skill: 3D Toon World (`video-style-3d-toon`)

Use this skill whenever the user wants a **playful, stylized 3D world with 2D drawn cartoon characters** (similar to Ricks Clips / explainer animation style) built 100% in code with Three.js + Remotion.

## 1. Visual Signature
- **3D World**: Procedural Three.js geometry (`kit.tsx`, painted canvas textures `tex.ts`), edge-detected ink outlines, ACES filmic tone mapping, tinted cool shadows + warm highlights (`Stage.tsx`).
- **2D Cartoon Cast**: Expressive characters drawn fresh per frame on canvas (`draw.ts` + `Toon.tsx`), supporting custom historical/modern hats (`nonla`, `mutuong`, `khanxep`, `top`, `boater`, `helmet`, `cabbie`, `flatcap`) and animated props (`sword`, `torch`, `scroll`, `newspaper`, `mug`, `coin`).
- **Cinematic Lighting Moods**: Define distinct `Look` presets per act (e.g. `dawnRiverLook`, `warRoomLook`, `nightStakesLook`, `battleSunsetLook`, `victoryGoldLook`).
- **M1 Air Thermal Safety**: Always pass `quality?: RenderQuality` (`draft | balanced | final`) to `<Stage>` and register 1-boot `StillsN` (`<Freeze>`) in `Root.tsx`.

## 2. Step-by-Step Production Workflow

1. **Pick next episode ID** (`epN`) and create `animated-shorts/episodes/epN/`:
   - `story.md`: Paradox hook → escalation → pivot → payoff → looping twist (16–20 shots, 60–85s) + fact-check table.
   - `shots.json`: `{ "id", "text", "say"? }` per shot.
   - `sound.json`: Ambience (`wind`, `room`, `pub`, `desk`) + timed SFX cues.
   - `upload.md`: Title (<60 chars), description, sources, tags, cover shot.
2. **Generate Voice & Mix**:
   - Vietnamese (fast Piper): `cd animated-shorts && node scripts/voice-piper.mjs epN duyoryx3175.onnx 1.15 && node scripts/sound.mjs epN`
   - English (Kokoro): `cd animated-shorts && node scripts/voice.mjs epN am_michael 1.15 && node scripts/sound.mjs epN`
3. **Build 3D Cast, Sets & Shots (`animated-shorts/src/epN/`)**:
   - `cast.ts`: Character specs (`ToonSpec`).
   - `sets.tsx`: Lighting `Look` moods + reusable 3D environment components (signs/maps live inside the 3D world!).
   - `shots.tsx`: One gliding camera pose (`from` → `to`, `lookFrom` → `lookTo`, `focus`) + animated character poses per shot. Always use `h={...}` (not `scale`) on `<Toon>`.
   - `Episode.tsx`: Export `EpisodeN`, `ShotStillN`, `StillsSequenceN`, `stillsCountN`, `totalFramesN`.
   - Register `ShortN`, `ShotN`, and `StillsN` in `animated-shorts/src/Root.tsx`.
4. **Review Stills & Render**:
   - Run **3. Render Stills (Preview)** (uses 1-boot 540p draft sequence) to inspect every shot before full render.
   - Render **Draft 540p** to review pacing/camera, then **Balanced 1080p** (recommended for Mac Air M1) or **Final 1080p**.

## 3. Reference Episodes
- Vietnamese History 3D sample: `ep3` (`animated-shorts/src/ep3/` + `animated-shorts/episodes/ep3/`).
- European History 3D sample: `ep2` (`animated-shorts/src/ep2/` + `animated-shorts/episodes/ep2/`).
