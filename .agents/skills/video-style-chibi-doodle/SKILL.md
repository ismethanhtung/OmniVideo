---
name: video-style-chibi-doodle
description: >-
  Create a VIP Pro 16:9 Hand-Drawn Chibi Doodle Science/Story Explainer video (Bilibili / HuaZhaHuaXiaoLao style) in pure 2D code (0% WebGL) with SVG hand-drawn brush line boil, spring squash-and-stretch animations, rich environmental micro-details (mugs, plants, lamps, sticky notes, books, slippers), expressive chibi characters with accessories (glasses, sleepcap, beret, sweat drops), split comic panels, and Vietnamese/English bottom subtitles — blazing fast & ice-cold on MacBook Air M1 8GB.
---

# Video Style Skill: VIP Pro Hand-Drawn Chibi Doodle (`video-style-chibi-doodle`)

Use this skill whenever the user wants a **charming, ultra-detailed 2D hand-drawn chibi comic explainer** (16:9 `1280x720` or `1920x1080`, Bilibili science/storytelling style) built 100% in pure 2D SVG/Canvas code (**0% WebGL**, lightning fast & ice-cold on MacBook Air M1 8GB).

## 1. Non-Negotiable VIP Pro Craft Standards (10/10 Rulebook)

NEVER cut corners or draw bare geometric placeholders. Every single frame MUST meet these 6 craft rules:

1. **Authentic Hand-Drawn Ink & Line Boil (`HandDrawnDefs` + `useBoil`)**:
   - Always wrap SVG artwork in `<g filter="url(#...)">` using `HandDrawnDefs` (`feTurbulence` + `feDisplacementMap scale="2.4"`, stepping `seed` every 5 frames) so lines look genuinely hand-inked with flipbook line boil.
   - Use thick dark-brown ink (`#2b1e16`, `strokeWidth: 5..9`) — never harsh `#000000` hairlines.
   - Frame every shot inside `ComicFrame` (white outer margin + thick wobbly comic border) or `SplitComicFrame` (2 side-by-side panels with white gutter).

2. **Mandatory Environmental Micro-Details (NEVER draw bare furniture!)**:
   - **Desk / Study table**: MUST include monitor with screen content + sticky note on bezel, keyboard & mouse, **steaming coffee/tea mug**, **mini potted plant/cactus**, **desk lamp with warm glow cone**, and office chair back.
   - **Bedroom / Room**: MUST include subtle wallpaper stripes, floorboards, contact shadows, books stacked on chest, potted succulent with rim highlight, framed portrait, **slippers on floor**, wall light switch, nightstand with water glass/alarm clock/mini lamp, starry moon window, and blanket fold lines.
   - **Flashback / Lab**: Include greyscale comic panels with scientists in glasses holding clipboards, charts, and monitors.
   - **Abstract / Infographic panels**: Add subtle notebook grid lines or sunburst rays, floating sparkles `✦`, musical notes `♪`, curved motion lines `(( ))`, and animated rising `Z z z`.

3. **Expressive Character Accessories & Micro-Animations**:
   - Characters must NEVER look static: use natural blinking (`frame % 96 < 4`), gentle talking squash-and-stretch bounce, waving props, and `spring()` overshoot entrances.
   - Vary accessories across scenes to match context:
     - `glasses` (round study/explainer glasses with lens glint)
     - `hat`: `"sleepcap"` (cozy striped nightcap for sleeping shots), `"beret"` (explainer/artist moments), `"none"`
     - `armPose`: `"think"` (hand tapping chin), `"cheer"`, `"wave"`, `"down"`
     - `sweat` (animated falling comic sweat drop), `blanket` (cozy wrap), `shockBurst` (yellow comic burst `!!!`).

4. **Snappy Comedic Timing & Callouts**:
   - Use `ComicTag` with `spring()` pop-in (`delay` synced to voice beat) AND hand-drawn curved pointer arrows (`arrow="down-right" | "down-left"`).
   - Use `DigitalClockBadge` (`00:13`, `08:42`) for time-progression gags.
   - Use giant bold background typography (`NHỊP SINH HỌC`, `NHÂN TRÊN CHÉO`) behind foreground characters on key concept reveals.

5. **Bold Flat-Color Palette per Mood**:
   - Cozy room: `#624030` wall / `#71808a` floor (dims to `#3b2c25` + cool blue skin `#c4dcf2` when lights turn off).
   - Bedtime / Sleep: warm terracotta `#8a4c3e` + yellow pillow `#e0bd45`.
   - Concept / Science reveal: bright mustard yellow `#f6c945`, Day/Night split (`#f6c945` vs `#4f5b93`), pure white notebook grid `#ffffff`, terracotta red `#b5544b`.

6. **Bottom Comic Subtitles**:
   - Use `ComicSubtitle` (bold Montserrat 800, Vietnamese subset, white fill with thick `#1a120d` stroke positioned cleanly at `bottom: 32px`).

## 2. Step-by-Step Production Workflow

1. **Create episode files in `animated-shorts/episodes/epN/`**:
   - `story.md`, `shots.json` (10–16 punchy Vietnamese/English lines, ~50–65s), `sound.json` (comical `pop`, `thump`, `tick`, `whoosh`, `shimmer` cues), `upload.md`.
2. **Generate Voice & Mix**:
   - Piper VI (fast): `cd animated-shorts && node scripts/voice-piper.mjs epN duyoryx3175.onnx 1.12 && node scripts/sound.mjs epN`
   - ZeroTTS Clone (`2.zip`): `cd animated-shorts && node scripts/voice-zerotts.mjs epN 2.zip 1.0 && node scripts/sound.mjs epN`
3. **Build Scenes (`animated-shorts/src/epN/`)**:
   - Import reusable VIP Pro components from `../engine/ChibiDoodle.tsx` (`ComicFrame`, `SplitComicFrame`, `RoomBg`, `ChibiGirl`, `BlobClockMan`, `OrganCharacter`, `ComicTag`, `DigitalClockBadge`, `ComicSubtitle`, `HandDrawnDefs`).
   - Apply the **Mandatory Environmental Micro-Details** checklist to every single shot!
   - Register `ShortN`, `ShotN`, `StillsN` at `1280x720` (16:9) in `animated-shorts/src/Root.tsx`.
4. **Review & Render**:
   - Open **Animated Shorts Studio** → select `epN` → click **3. Render Stills (Preview)** (1-boot sequence) to inspect every frame → click **4. Render Video MP4**.

## 3. Reusable Reference Assets (Copy & Import — DO NOT Re-code from Scratch!)
Always import the pre-crafted canonical assets from `animated-shorts/src/engine/ChibiDoodle.tsx` so characters stay 100% consistent across every episode:
- **`ChibiGirl`** (visual sheet: `assets/chibi-girl-sheet.svg`): Pixel-faithful A-line fluffy bell hair (`#6a4019`), warm `#45240b` ink outlines, 2-leaf top cowlick, 2 amber highlight pills (`#9c6428`), plump mochi-cheek face, huge oval-round eyes tucked under scalloped bangs, petite cobalt blue double-V-neck sweater (`#2b7cd3`), pleated mustard skirt (`#f4b856`), plus accessories (`glasses`, `hat="sleepcap"|"beret"`, `armPose="down"|"think"|"cheer"`, `sweat`, `blanket`, `prop="switch"|"pillow"|"both"`).
- **`RoomBg`**: Detailed cozy room with wallpaper stripes, books, potted succulent, framed art, slippers, light switch, and floor light spill.
- **`BlobClockMan`** & **`OrganCharacter`**: Reusable concept/organ explainer characters.

## 4. Reference Episode
- Sample implementation: `ep6` (`animated-shorts/src/ep6/` + `animated-shorts/episodes/ep6/`).
