# TASK-FAST-VIDEO-113 - Auteur Flagship v2.11 24-Scene Full HD 1080p Episode (`ep30`: "Hội chứng ‘tiếc công’: Tại sao ta biết rõ một mối quan hệ hay một con đường đã cạn kiệt, nhưng vẫn cố ở lại chỉ vì tiếc những năm tháng đã bỏ ra?") + `>= 600 LOC` per `setsAct1..4.tsx` + 3 Bespoke `<PsychologyConceptPlate>` Book-Plates + ZeroTTS `1.zip @ 1.2x` Voice

## Metadata
- **ID**: `FAST-VIDEO-113`
- **Status**: `Done`
- **Target Phase**: `Phase Auteur Flagship / Engine v2.11`
- **Owner**: `AI Agent`
- **Created**: `2026-12-06`
- **Completed**: `2026-12-06`

## Goal
Create the inaugural **Engine v2.11 Auteur Flagship** 24-scene Full HD `1920×1080` 3D Stickman Psychology Film **`ep30`** on **"Hội chứng ‘tiếc công’: Tại sao ta biết rõ một mối quan hệ hay một con đường đã cạn kiệt, nhưng vẫn cố ở lại chỉ vì tiếc những năm tháng đã bỏ ra?"** (*Sunk Cost Fallacy in Human Bonds & Life Paths*):
1. **Peak Literary Vietnamese Screenwriting & `/zerotts-voice-lab` Voiceover (`1.zip @ 1.2x`)**:
   - Write `animated-shorts/episodes/ep30/story.md`, `upload.md`, and 24 razor-sharp, deeply human literary Vietnamese narration shots in `animated-shorts/episodes/ep30/shots.json` (~480–540 words).
   - Synthesize `animated-shorts/public/ep30/voice.wav` + `animated-shorts/episodes/ep30/timing.json` via `node animated-shorts/scripts/voice-zerotts.mjs ep30 1.zip 1.2` (`seed=42`, `sentenceSilence=0.2s`, `cfgScale=1.0`, `normalizeVi=true`, `48000 Hz`, strictly Voice-Only / zero BGM).
2. **3 Bespoke Hand-Inked Gouache `<PsychologyConceptPlate>` Motifs in `fx2d.tsx`**:
   - Extend `<PsychologyConceptPlate>` in `animated-shorts/src/engine/ling/fx2d.tsx` (and sync byte-for-byte to `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`) with 3 brand-new editorial book-plate illustrations tailored to `ep30`:
     - `"sunk-ledger"` (Ngụy Biện Chi Phí Chìm — *Sunk Cost Fallacy · Richard Thaler & Hal Arkes*)
     - `"escalation-anchor"` (Cam Kết Leo Thang Vào Lối Cũ — *Escalation of Commitment · Barry Staw*)
     - `"open-departure"` (Can Đảm Cắt Lỗ & Quyền Được Rẽ Ngang — *Prospective Agency & Emotional Unbinding*)
3. **Hyper-Detailed Lived-In 3D Worlds (`>= 600` Substantive Lines per `setsAct1..4.tsx`, `>= 2,500+ LOC` Total) + Real-World Auteur Cinematography**:
   - Build `animated-shorts/src/ep30/setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, and `setsAct4.tsx` with **`>= 600` lines each** (verified by `node animated-shorts/scripts/verify-auteur-standard.mjs ep30`), filling all 4 quadrants of every scene with lived-in architectural & domestic micro-detail (baseboards, wall switches, crooked shoes in entryway, stacked dishes, umbrella stand, simmering pot, cold dinner bowls, switched-off terminal departure board, rusted iron grilles, overhead wires, puddle reflections, blurred foreground doorframes/rain-streaked glass/bookshelves).
   - Design real-world film-director camera language across all 21 3D shots: frame-within-a-frame through half-open apartment doors & rain-beaded windows, foreground bokeh parallax dolly tracking (`aperture: 0.36–0.48`), over-the-shoulder compositions, low-angle architectural pressure shots, crane pull-backs, and nuanced everyday human micro-gestures.
   - 100% Episode Isolation (0 `../ep*` imports), 21/21 `<Stage>` wrapped in `withGloom()`, 0 indoor `LushPottedPlant`, 0 `fillText` on props, 100% distance-locked locomotion (`walkAlongPath` & `ProceduralNPC` `lane`).
4. **2-Sheet Preview QC & Full HD `1920×1080` Master Render**:
   - Render all 24 stills (`Stills30`), build `preview_sheet_1.png` & `preview_sheet_2.png` via `build-preview-sheets.cjs ep30`, visually inspect every single shot via `read_file`, fix any framing/lighting defects, pass `test-ep30.mjs` + `verify-auteur-standard.mjs ep30` + Vitest suites, and render `animated-shorts/episodes/ep30/out/episode_30_sunk_cost_station_1080p.mp4` (`Short30Master15`, `--scale=1.5 --crf=18`).

## Scope
- **In**: `animated-shorts/src/engine/ling/fx2d.tsx`, `.agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx`, `animated-shorts/episodes/ep30/*`, `animated-shorts/public/ep30/voice.wav`, `animated-shorts/src/ep30/*`, `animated-shorts/src/Root.tsx`, `animated-shorts/scripts/test-ep30.mjs`, governance files.

## Acceptance Criteria
1. `ep30` has 24 literary Vietnamese shots synced to `zerotts:1.zip` @ `1.2x` (`seed=42`), `voice.wav` @ `48000 Hz`, zero BGM.
2. `node animated-shorts/scripts/verify-auteur-standard.mjs ep30` passes (`setsAct1..4.tsx` each `>= 600` total lines and `>= 500` non-blank/non-comment code lines, 0 `../ep*` imports, 0 indoor `LushPottedPlant`).
3. 21/21 `<Stage>` wrapped in `withGloom()`, 0 `fillText` in 3D sets, 0 raw `walkPose()`, and 3 bespoke `<PsychologyConceptPlate>` book-plates (`sunk-ledger`, `escalation-anchor`, `open-departure`) synced byte-for-byte with `references/fx2d.tsx`.
4. All 24 scenes verified cleanly on `preview_sheet_1.png` & `preview_sheet_2.png` with auteur camera framing, unobstructed faces, grounded feet, rich 4-quadrant lived-in detail, and Full HD `1920×1080` MP4 `episode_30_sunk_cost_station_1080p.mp4` rendered cleanly.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep30`
- `node animated-shorts/scripts/test-ep30.mjs`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- Visual inspection of `ep30` `preview_sheet_1.png` & `preview_sheet_2.png` + `ffmpeg -i` stream verification of `episode_30_sunk_cost_station_1080p.mp4` + `npm run guard:version`.


## Test Evidence
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep30` → `[verify-auteur-standard] OK for ep30: setsAct1.tsx=761L (663 code), setsAct2.tsx=625L (548 code), setsAct3.tsx=643L (554 code), setsAct4.tsx=621L (534 code)` (`2,650` total lines / `2,299` substantive code lines).
- `node animated-shorts/scripts/test-ep30.mjs` → `[test-ep30] ALL CHECKS PASSED (21 auteur 3D shots [2650 LOC across setsAct1..4] + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x 176.938s, 0 cross-ep imports, 0 indoor potted plants, 21/21 withGloom)`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → `14/14` passing.
- `animated-shorts/episodes/ep30/out/episode_30_sunk_cost_station_1080p.mp4` → `248 MB`, `00:02:58.60`, `1920x1080` H.264 High (`11,342 kb/s`, 15fps), `48000 Hz` AAC stereo (`317 kb/s`), Voice-Only (`zerotts:1.zip @ 1.2x`).
- `npm run guard:version` → `[version-guard] OK`.
