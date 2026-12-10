# TASK-FAST-VIDEO-111 - Masterpiece 24-Scene Full HD 1080p Episode (`ep29`: "Bình yên thật sự không phải là cuộc đời hết giông bão — mà là ngày bạn thôi không còn cần chứng minh mình đang sống tốt với bất kỳ ai") + 3 Bespoke `<PsychologyConceptPlate>` Book-Plate Illustrations + ZeroTTS `1.zip @ 1.2x` Voice

## Metadata
- **ID**: `FAST-VIDEO-111`
- **Status**: `Done`
- **Target Phase**: `Phase Content Flagship / Engine v2.10`
- **Owner**: `AI Agent`
- **Created**: `2026-12-06`
- **Completed**: `2026-12-06`

## Goal
Create a museum-grade, deeply moving 24-scene Full HD `1920×1080` 3D Stickman Psychology Film **`ep29`** on **"Bình yên thật sự không phải là cuộc đời hết giông bão — mà là ngày bạn thôi không còn cần chứng minh mình đang sống tốt với bất kỳ ai"** (*Quiet Self-Acceptance — Sự tự do khỏi ánh nhìn phán xét*):
1. **Deep Poetic Vietnamese Screenplay & `/zerotts-voice-lab` Voiceover (`1.zip @ 1.2x`)**:
   - Write `animated-shorts/episodes/ep29/story.md`, `upload.md`, and 24 literary, emotionally resonant Vietnamese shots in `animated-shorts/episodes/ep29/shots.json`.
   - Synthesize `animated-shorts/public/ep29/voice.wav` + `animated-shorts/episodes/ep29/timing.json` via `node animated-shorts/scripts/voice-zerotts.mjs ep29 1.zip 1.2` (`seed=42`, `sentenceSilence=0.2s`, `cfgScale=1.0`, `normalizeVi=true`, `48000 Hz`, strictly Voice-Only / zero BGM).
2. **3 Bespoke Hand-Inked Gouache `<PsychologyConceptPlate>` Motifs in `fx2d.tsx`**:
   - Extend `<PsychologyConceptPlate>` in `animated-shorts/src/engine/ling/fx2d.tsx` (and sync byte-for-byte to `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`) with 3 brand-new editorial book-plate illustrations tailored to `ep29`:
     - `"looking-glass"` (Cái Tôi Trong Gương Người Khác — *Looking-Glass Self · Charles Horton Cooley*)
     - `"spotlight-stage"` (Hiệu Ứng Ánh Đèn Sân Khấu — *The Spotlight Effect · Thomas Gilovich*)
     - `"unwatched-terrace"` (Sự Tự Chấp Nhận Thầm Lặng — *Quiet Self-Acceptance & Inner Sovereignty*)
3. **21 Bespoke Full-Screen 3D Visual Dioramas (`animated-shorts/src/ep29/`)**:
   - 100% original non-recycled spaces (boutique cafe table arranging coffee/croissant 5 times for a photo while the coffee goes cold, reunion banquet hall round-tables where everyone polishes invisible badges, coatroom mirror rack hanging heavy theatrical masks/coats, glass display-box apartment where passersby walk past without looking, rainy bus shelter where every commuter stares only into their own glowing umbrella/phone, wooden stage with empty auditorium seats & switched-off spotlight, weathered stone lighthouse standing calm inside coastal sea spray & wind, corridor of tall tilted mirrors being covered with warm linen drapes, tailor fitting room stepping out of stiff oversized armor-suit into soft everyday cardigan, rainy balcony bringing laundry inside calmly without panic, cobbler/watchmaker bench repairing an heirloom watch just for oneself, quiet neighborhood bakery walk buying warm bread at dusk, riverside fishing/sketching pier in mist, macro serene shine-eyes portrait releasing a long breath, breezy rooftop terrace setting hot tea on iron railing with zero cameras, twilight courtyard dinner for one under warm bulb string, sweeping crane-up over rainy-yet-warm neighborhood lanterns, lone warm attic dormer window glowing calmly as rain falls outside).
   - 100% Episode Isolation (0 `../ep*` imports), 21/21 `<Stage>` wrapped in `withGloom()`, 0 indoor `LushPottedPlant`, 0 `fillText` on props, 100% distance-locked locomotion (`walkAlongPath` & `ProceduralNPC` `lane`).
4. **2-Sheet Preview QC & Full HD `1920×1080` Master Render**:
   - Render all 24 stills (`Stills29`), build `preview_sheet_1.png` & `preview_sheet_2.png` via `build-preview-sheets.cjs ep29`, inspect every single shot via `read_file`, fix any framing/lighting defects, pass `test-ep29.mjs` + Vitest suites, and render `animated-shorts/episodes/ep29/out/episode_29_quiet_self_acceptance_1080p.mp4` (`Short29Master15`, `--scale=1.5 --crf=18`).

## Scope
- **In**: `animated-shorts/src/engine/ling/fx2d.tsx`, `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`, `animated-shorts/episodes/ep29/*`, `animated-shorts/public/ep29/voice.wav`, `animated-shorts/src/ep29/*`, `animated-shorts/src/Root.tsx`, `animated-shorts/scripts/test-ep29.mjs`, governance files.

## Acceptance Criteria
1. `ep29` has 24 shots synced to `zerotts:1.zip` @ `1.2x` (`seed=42`), `voice.wav` @ `48000 Hz`, zero BGM.
2. Zero `../ep*` imports, zero indoor `LushPottedPlant`, zero `fillText` in 3D sets, zero raw `walkPose()`, 21/21 `<Stage>` wrapped in `withGloom()`, and 3 bespoke `<PsychologyConceptPlate>` book-plates (`looking-glass`, `spotlight-stage`, `unwatched-terrace`) synced byte-for-byte with `references/fx2d.tsx`.
3. All 24 scenes verified cleanly on `preview_sheet_1.png` & `preview_sheet_2.png` with unobstructed faces, grounded feet, rich 4-quadrant detail, and crisp Vietnamese typography.
4. Both `episode_28_art_of_enough_1080p.mp4` (`FAST-VIDEO-110`) and `episode_29_quiet_self_acceptance_1080p.mp4` (`FAST-VIDEO-111`) rendered cleanly in Full HD `1920×1080`, all tests pass, and `npm run guard:version` outputs `[version-guard] OK`.

## Test Plan
- `node animated-shorts/scripts/test-ep28.mjs` & `node animated-shorts/scripts/test-ep29.mjs`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- Visual inspection of `ep29` `preview_sheet_1.png` & `preview_sheet_2.png` + `ffmpeg -i` stream verification of both `ep28` and `ep29` 1080p MP4s + `npm run guard:version`.


## Test Evidence
- `node animated-shorts/scripts/test-ep29.mjs` → `[test-ep29] ALL CHECKS PASSED (21 pure-visual 3D shots + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x 199.335s, 0 cross-ep imports, 0 indoor potted plants, 21/21 withGloom)`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → `14/14` passing.
- `animated-shorts/episodes/ep29/out/episode_29_quiet_self_acceptance_1080p.mp4` → `272 MB`, `00:03:21.00`, `1920x1080` H.264 High (`11,039 kb/s`, 15fps), `48000 Hz` AAC stereo (`317 kb/s`), Voice-Only (`zerotts:1.zip @ 1.2x`).
