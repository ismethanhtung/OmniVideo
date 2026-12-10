---
name: video-style-vector-cinema
description: Create cinematic 9:16 Pure-2D Vector Stick-Cartoon Shorts (100% Code, 0% WebGL) with articulated 2-bone IK limbs, micro-expressions, multi-stop gradient atmospheric lighting, smooth camera pans/zooms, split-screens, blueprint schematics, and bold viral word-synced captions. Blazing fast & ice-cold on MacBook Air M1 8GB.
---

# Video Style: Vector Cinema 2D (Stick-Cartoon Điện Ảnh — 100% Code)

## 1. Visual DNA
- **Format**: 9:16 vertical (`1080×1920`, 30fps), **0% WebGL** (pure SVG + React + Remotion).
- **Character Design (`VectorCharacter`)**:
  - Crisp white shaded oval head (`#ffffff → #dce4f0`, `#222736` 5.5px stroke) with geometric hair/hats (`spiky`, `blueCap`, `yellowCap`, `blackCap`, `grandma`, `pilot`, `officeSpiky`, `beanie`).
  - Capsule/pill hoodie torso with gradient shading and optional white ID badge clip.
  - **Articulated 2-Bone IK Stick Limbs**: true knee & elbow bends for natural `walk`, `stepIn`, `sit`, `slouch`, `idle` poses and `holdPhone`, `holdCoffee`, `holdSign`, `pointRight`, `wave`, `typing`, `chopsticks` arm gestures.
  - **Micro-Acting**: organic breathing bob, periodic automatic blinking, eye-darting (`lookX`, `lookY`), subtle head tilt, and 10 moods (`neutral`, `grin`, `happy`, `happyArc`, `frown`, `suspicious`, `shock`, `terrified`, `sad`, `ghost`).
- **Cinematic Lighting & Depth**:
  - Multi-stop sky gradients, misty distant skylines, bokeh orbs, volumetric streetlamp spotlights, animated rain + puddle splashes, sakura petals, and specular glass reflections.
- **Viral Captions (`CinemaCaption`)**:
  - Bold white Montserrat 900 with heavy dark stroke (`#0e131f`) popping smoothly in 2-word chunks synced to `timing.json`.

## 2. Canonical Reusable Assets
Import directly from `animated-shorts/src/engine/VectorCinema.tsx` — never re-code from scratch:
- `VectorCharacter` (Reference sheet: `assets/protagonist-sheet.svg`)
- `TeleportPod` (Reference sheet: `assets/teleport-pod-sheet.svg`)
- `CinemaCamera`, `CinemaCaption`, `NYDayBackdrop`, `TokyoNightBackdrop`, `PuffTree`, `RainOverlay`

## 3. Reference Episode
See `animated-shorts/src/ep7/shots.tsx` and `animated-shorts/src/ep7/Episode.tsx` (15-shot 57s cover of *What If Humans Invent Teleportation?*).
