---
name: video-style-hybrid-25d
description: >-
  Create a cinematic Hybrid 2.5D Illustrated Animated Short (9:16) using cohesive painterly AI artwork per shot, pure-2D Ken Burns camera motion (pan/zoom/tilt/sway/shake), 2D parallax atmosphere layers (mist, embers, sunbeams, night), Vietnamese/English captions, and fast Piper/Kokoro voice — ZERO WebGL so it renders fast and ice-cold on MacBook Air M1 8GB.
---

# Video Style Skill: Hybrid 2.5D Illustrated (`video-style-hybrid-25d`)

Use this skill whenever the user wants a **high-detail, painterly, cinematic Animated Short** that renders **5–10x faster and ice-cold on low-RAM / fanless laptops (MacBook Air M1 8GB)** with **0% WebGL**.

## 1. Visual Signature
- **Artwork**: Vertical 9:16 painterly graphic-novel / cinematic animated film concept art (rich brushstrokes, dramatic lighting, warm highlights vs indigo shadows, strictly **no text / letters / watermarks** inside images).
- **Motion (Pure 2D)**: Smooth Ken Burns camera (`scaleFrom` → `scaleTo`, `x/y` pan, subtle `rot`, organic `sway`, optional `shake` for action climax) via `animated-shorts/src/engine/Stage25D.tsx`.
- **Atmosphere Layers (Pure CSS/DOM)**: `mist` (drifting fog), `embers` (rising sparks), `sunbeams` (golden rays), `night` (moonlight mist + torch sparks), plus cinematic vignette and 6-frame fade-in.
- **Audio & Captions**: Fast local Piper Vietnamese TTS (`scripts/voice-piper.mjs`) or Kokoro EN (`scripts/voice.mjs`) + code-generated music/SFX (`scripts/sound.mjs`) + Montserrat bold captions (`Captions.tsx`).

## 2. Step-by-Step Production Workflow

1. **Pick next episode ID** (`epN`, e.g. `ep5`) and create `animated-shorts/episodes/epN/`:
   - `story.md`: Tight 8–12 sentence hook → escalation → climax → twist narrative (35–60s) with fact-check table.
   - `shots.json`: Array of `{ "id", "text", "say"? }` (1 punchy sentence per shot; expand years/numbers in `say` for Vietnamese Piper).
   - `sound.json`: Ambience per shot + timed SFX (`whoosh`, `thump`, `knock`, `shimmer`, `pop`).
   - `upload.md`: Curiosity title (<60 chars), 2-line description + sources, tags, cover shot.
2. **Generate cohesive 9:16 illustrations** (via `image-generator` subagent or AI Image Studio):
   - Use ONE shared art direction block across all shots (painterly cinematic concept art, 9:16 portrait, NO text/watermarks).
   - Save images into `animated-shorts/public/epN/art/s01.jpg` .. `sNN.jpg`.
   - Convert/copy resized previews into `animated-shorts/episodes/epN/stills/s01.png` .. `sNN.png` so **Review Stills** works instantaneously.
3. **Generate Voice & Mix**:
   - Vietnamese (fast): `cd animated-shorts && node scripts/voice-piper.mjs epN duyoryx3175.onnx 1.15 && node scripts/sound.mjs epN`
   - English: `cd animated-shorts && node scripts/voice.mjs epN am_michael 1.15 && node scripts/sound.mjs epN`
4. **Wire Remotion Episode (`animated-shorts/src/epN/`)**:
   - Copy `animated-shorts/src/ep4/shots.ts` and `Episode.tsx` as template.
   - Tailor `cam` (`scaleFrom`, `scaleTo`, `xFrom/xTo`, `yFrom/yTo`, `shake`) and `atmosphere` (`mist | embers | sunbeams | night | none`) per shot to match the story beat.
   - Register `ShortN`, `ShotN`, and `StillsN` in `animated-shorts/src/Root.tsx`.
5. **Render & Review**:
   - Open **Animated Shorts Studio** → select `epN` → review instant stills → render **Draft 540p** first, then **Balanced 1080p** or **Final 1080p**.

## 3. Reference Episode
- Sample implementation: `ep4` (`animated-shorts/src/ep4/` + `animated-shorts/episodes/ep4/`).
