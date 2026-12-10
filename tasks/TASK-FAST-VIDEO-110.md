# TASK-FAST-VIDEO-110 - Masterpiece 24-Scene Full HD 1080p Episode (`ep28`: "Nghệ thuật ‘đủ’ trong một thế giới không ngừng bảo bạn phải chạy nhanh hơn: Làm sao để có tham vọng mà không tự biến đời mình thành cuộc rượt đuổi vô tận?") + 3 Bespoke `<PsychologyConceptPlate>` Book-Plate Illustrations + ZeroTTS `1.zip @ 1.2x` Voice

## Metadata
- **ID**: `FAST-VIDEO-110`
- **Status**: `Done`
- **Target Phase**: `Phase Content Flagship / Engine v2.10`
- **Owner**: `AI Agent`
- **Created**: `2026-12-05`
- **Completed**: `2026-12-06`

## Goal
Create a museum-grade, deeply moving 24-scene Full HD `1920×1080` 3D Stickman Psychology Film **`ep28`** on **"Nghệ thuật ‘đủ’ trong một thế giới không ngừng bảo bạn phải chạy nhanh hơn: Làm sao để có tham vọng mà không tự biến đời mình thành cuộc rượt đuổi vô tận?"** (*Hedonic Treadmill vs. Nội lực tĩnh*):
1. **Deep Poetic Vietnamese Screenplay & `/zerotts-voice-lab` Voiceover (`1.zip @ 1.2x`)**:
   - Write `animated-shorts/episodes/ep28/story.md`, `upload.md`, and 24 rich literary Vietnamese shots in `animated-shorts/episodes/ep28/shots.json` (~450–520 words, ~3m 10s–3m 35s @ `1.2x`).
   - Synthesize `animated-shorts/public/ep28/voice.wav` + `animated-shorts/episodes/ep28/timing.json` via `node animated-shorts/scripts/voice-zerotts.mjs ep28 1.zip 1.2` (`seed=42`, `sentenceSilence=0.2s`, `cfgScale=1.0`, `normalizeVi=true`, `48000 Hz`, strictly Voice-Only / zero BGM).
2. **3 Bespoke Hand-Inked Gouache `<PsychologyConceptPlate>` Motifs in `fx2d.tsx`**:
   - Extend `<PsychologyConceptPlate>` in `animated-shorts/src/engine/ling/fx2d.tsx` (and sync byte-for-byte to `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`) with 3 brand-new editorial book-plate illustrations tailored to `ep28`:
     - `"hedonic-wheel"` (Guồng Chạy Thích Nghi Khoái Cảm — *Hedonic Adaptation · Brickman & Campbell*)
     - `"mirage-summit"` (Ảo Giác Đích Đến — *Arrival Fallacy · Tal Ben-Shahar*)
     - `"still-anchor"` (Nội Lực Tĩnh & Nghệ Thuật Đủ — *Grounded Ambition & Intrinsic Sufficiency*)
3. **21 Bespoke Full-Screen 3D Visual Dioramas (`animated-shorts/src/ep28/`)**:
   - 100% original non-recycled spaces (rush-hour boulevard crosswalk sea, glowing salary notification quickly fading in dark taxi, brass pocket-watch subway platform, moving-horizon golden doorframe desert/salt-flat, trophy shelf where newest trophy dims overnight, glass corporate atrium multi-tier race, cracked porcelain teacup overflowing on study desk, midnight highway tollgate endless headlights, rainy convenience-store window reflection, warm woodworker's porch shaving cedar curls while crowd rushes past, pottery wheel studio steady hands, rooftop telescope/lantern horizon, bonsai/courtyard stone lantern rain garden, railway switch choosing quiet coastal branch, riverside stone-skipping dusk, macro peaceful shine-eyes breath, hilltop cedar bench overlooking distant city river of lights, lone warm craftsman studio window crane finale).
   - 100% Episode Isolation (0 `../ep*` imports), 21/21 `<Stage>` wrapped in `withGloom()`, 0 indoor `LushPottedPlant`, 0 `fillText` on props, 100% distance-locked locomotion (`walkAlongPath` & `ProceduralNPC` `lane`).
4. **2-Sheet Preview QC & Full HD `1920×1080` Master Render**:
   - Render all 24 stills (`Stills28`), build `preview_sheet_1.png` & `preview_sheet_2.png` via `build-preview-sheets.cjs ep28`, inspect every single shot via `read_file`, fix any framing/lighting defects, pass `test-ep28.mjs` + Vitest suites, and render `animated-shorts/episodes/ep28/out/episode_28_art_of_enough_1080p.mp4` (`Short28Master15`, `--scale=1.5 --crf=18`).

## Scope
- **In**: `animated-shorts/src/engine/ling/fx2d.tsx`, `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`, `animated-shorts/episodes/ep28/*`, `animated-shorts/public/ep28/voice.wav`, `animated-shorts/src/ep28/*`, `animated-shorts/src/Root.tsx`, `animated-shorts/scripts/test-ep28.mjs`, governance files.

## Acceptance Criteria
1. `ep28` has 24 shots synced to `zerotts:1.zip` @ `1.2x` (`seed=42`), `voice.wav` @ `48000 Hz`, zero BGM.
2. Zero `../ep*` imports, zero indoor `LushPottedPlant`, zero `fillText` in 3D sets, zero raw `walkPose()`, 21/21 `<Stage>` wrapped in `withGloom()`, and 3 bespoke `<PsychologyConceptPlate>` book-plates (`hedonic-wheel`, `mirage-summit`, `still-anchor`) synced byte-for-byte with `references/fx2d.tsx`.
3. All 24 scenes verified cleanly on `preview_sheet_1.png` & `preview_sheet_2.png` with unobstructed faces, grounded feet, rich 4-quadrant detail, and crisp Vietnamese typography.
4. Full HD `1920×1080` MP4 `episode_28_art_of_enough_1080p.mp4` rendered cleanly, `test-ep28.mjs` + Vitest suites pass, and `npm run guard:version` outputs `[version-guard] OK`.

## Test Plan
- `node animated-shorts/scripts/test-ep28.mjs`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- Visual inspection of `ep28` `preview_sheet_1.png` & `preview_sheet_2.png` + `ffmpeg -i` stream verification of `episode_28_art_of_enough_1080p.mp4` + `npm run guard:version`.


## Test Evidence
- `node animated-shorts/scripts/test-ep28.mjs` → `[test-ep28] ALL CHECKS PASSED (21 pure-visual 3D shots + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x 222.972s, 0 cross-ep imports, 0 indoor potted plants, 21/21 withGloom)`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → `14/14` passing.
- `animated-shorts/episodes/ep28/out/episode_28_art_of_enough_1080p.mp4` → `306 MB`, `00:03:44.62`, `1920x1080` H.264 High (`11,088 kb/s`, 15fps), `48000 Hz` AAC stereo (`317 kb/s`), Voice-Only (`zerotts:1.zip @ 1.2x`).
