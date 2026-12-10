# TASK-FAST-VIDEO-101 - Exhaustive Frame-by-Frame Reverse Engineering of `public/video/5.mp4` (Masterpiece Benchmark) + Engine v2.5 Craft Upgrade (Eye Blinks & Fluid Gaze, Painterly Layered Trees, Architectural Micro-Detail, Zoom/Match-Cut Transitions, Flexible Editorial Typography) + Master Skill v2.5 ("Sáng tạo • Cẩn thận • Đừng vội vàng")

## Metadata
- **ID**: `FAST-VIDEO-101`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.132`

## Goal
Deeply and unhurriedly study `public/video/5.mp4` (full 4:04 film) frame-by-frame across every dimension the user highlighted as "perfection":
1. **Living Eyes & Micro-Acting**: natural periodic blinking, dynamic saccades/gaze shifts, non-repetitive custom expressions, gloom vertical forehead lines (`||||||`), subtle brow/lid motion.
2. **Artistic Painterly Foliage & Organic Sketch Craft**: layered translucent overlapping painterly watercolor/gouache foliage blobs with sketchy cross-strokes and soft atmospheric depth (replacing rigid plastic sphere trees).
3. **Architectural Illustration Micro-Detail**: dense hand-inked urban/interior storytelling details (balcony iron grilles, AC units & pipes, hanging laundry, rolling shutters, overhead wires, double-pass sketchy ink lines, warm backlit rim highlights on dark silhouettes).
4. **Creative Camera Choreography & Transitions**: zoom-into-transition cuts, extreme low-angle wide-lens perspective (looming foreground figures towering over hero), dynamic match-cuts, creative non-repetitive camera language.
5. **Flexible, Unconstrained Editorial Typography**: break out of single-template text cards into diverse artistic layouts (vertical monumental side typography + minimalist horizon silhouette + whispered sub-poetry, kinetic split/offset text, translucent ink washes, custom per-beat visual design).
6. **Core Creative Philosophy Rule (User-Mandated)**: Codify permanently in Master Skill v2.5 & `STYLE_BIBLE.md` §7: **"Sáng tạo • Linh hoạt • Cẩn thận • Đừng vội vàng • Không lười biếng — Chất lượng hoàn hảo từng khung hình."**

## Acceptance Criteria
1. Full frame-by-frame extraction & deep visual analysis of `public/video/5.mp4` (80+ timeline frames + targeted motion/blink/transition strips + quantitative telemetry), presented in a comprehensive Vietnamese analysis report artifact.
2. Core Engine v2.5 upgrades implementing the exact breakthroughs discovered in `5.mp4`:
   - `faceRig.ts` & `OrganicStickman3D.tsx`: natural automatic + scripted **eye blinking** (2-frame crisp lid closure + micro-squash), **fluid gaze saccades**, **forehead gloom lines (`gloom`)**, asymmetric/living eye dynamics, and **warm sunlit rim-highlight** support on dark silhouettes.
   - `decor3d.tsx`: **Artistic Painterly Trees (`PainterlyTree`)** using layered translucent overlapping watercolor/brush billboard strokes (`LAYER_FX`, zero ugly rigid spheres!) + **Architectural Detail Packs** (`UrbanApartmentFacade` with iron grilles, AC units, pipes, hanging laundry, rolling shutters, overhead alley cables!).
   - `fx2d.tsx` & `Stage.tsx`: **Flexible Editorial Typography Suite** (`MinimalSilhouetteCard`, `VerticalTitleOverlay`, `PoeticWhisperText`, `KineticQuoteOverlay`, `ZoomTransitionMask`, `IrisFadeTransition`) + zoom-in/whip/match-cut camera transition helpers (`camRig.ts` or `Stage.tsx`).
3. Automated unit/invariant test suite (`animated-shorts/scripts/test-ling-v25.mjs`) + `tsc --noEmit` (0 errors in touched files).
4. Master Skill v2.5 (`SKILL.md`), `STYLE_BIBLE.md` §7, and `references/` fully upgraded and byte-for-byte synced with the new craft philosophy (**Sáng tạo, Linh hoạt, Cẩn thận, Đừng vội vàng, Không lười biếng**).
5. Governance closed cleanly (`tasks/board.md`, `changelog/changelog.md`, patch bump, `npm run guard:version` OK).

## Test Plan
- Extract & visually inspect all `5.mp4` timeline contact sheets + consecutive motion/blink/transition strips.
- Run `node animated-shorts/scripts/test-ling-v25.mjs` verifying all v2.5 features (blink mechanics, gloom lines, `PainterlyTree`, `UrbanApartmentFacade`, flexible typography components, zoom transitions, skill sync & v2.4 pure-black ink preservation).
- Run `tsc --noEmit` (0 errors in all touched modules).
- Run `npm run guard:version` → `[version-guard] OK`.

## Test Evidence
- Extracted & inspected 83 timeline frames (every 3s across 04:03.52) + 3 high-fps motion strips (`strip_blink`, `strip_eye`, `strip_trans`) + 6 full-res `1280×720` architectural/tree frames from `public/video/5.mp4`; measured full-film telemetry (`meanL=0.346, p10=0.148, p50=0.307, p90=0.640, sat=0.303, R-B=+0.087`).
- `node animated-shorts/scripts/test-ling-v24.mjs` → `[test-ling-v24] ALL CHECKS PASSED`.
- `node animated-shorts/scripts/test-ling-v25.mjs` → `[test-ling-v25] ALL CHECKS PASSED` (verified living eye blinks/saccades, gloom lines, accessories, `PainterlyTree`, `UrbanApartmentFacade`, `OverheadWires`, `ChainLinkFence`, `SpeechRibbon3D`, 8 typography layouts, Craft Manifesto in `SKILL.md` v2.5, and byte-for-byte sync of all 6 engine files into `references/`).
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in all touched modules (`faceRig.ts`, `OrganicStickman3D.tsx`, `decor3d.tsx`, `fx2d.tsx`, `Stage.tsx`, `moods.ts`).
- `npm run guard:version` → `[version-guard] OK` (`v0.11.132`).
