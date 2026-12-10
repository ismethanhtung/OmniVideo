# TASK-FAST-VIDEO-109 - 100% Episode Isolation (`src/shared/`, Zero `../ep*` Coupling, Safe `Root.tsx` Deletion), Persistent Voice/Workflow Rules in `AGENTS.md` & `SKILL.md`, Voice-Only Independent MP4 Render, and Ultra-Fast 2-Sheet (12 Scenes/Sheet) Preview in Animated Shorts Studio

## Metadata
- **ID**: `FAST-VIDEO-109`
- **Status**: `Done`
- **Target Phase**: `Phase Setup / Animated Shorts Architecture & Pipeline`
- **Owner**: `AI Agent`
- **Created**: `2026-12-05`

## Goal
1. **Persist Voice & Production Rules Permanently Across Future Sessions**:
   - Record the proven `/zerotts-voice-lab` voice configuration (`1.zip`, `1.2x`, `seed=42`, `sentenceSilence=0.2s`, `cfgScale=1.0`, `normalizeVi=true`, `48kHz`, single-process batch), Voice-Only (zero agent BGM), 100% episode isolation (`../ep*` banned), and 2-sheet fast preview rules directly in `AGENTS.md` and `.agents/skills/video-style-3d-stickman-cinema/SKILL.md`, and set `zerotts:1.zip @ 1.20x` as the default in `AnimatedShortsPanel` & `runner.ts`.
2. **100% Episode Independence (Delete Any Episode Safely Without Breaking Others)**:
   - Extract all shared legacy sets & characters (`ep11`, `ep12`, `ep17`, `ep18`, `ep19`, `ep20`) into `animated-shorts/src/shared/` and refactor every `../ep*` import across `animated-shorts/src/ep12`..`ep21` to `../shared/...` (removing orphaned `src/ep11`).
   - Fix `stripEpisodeFromRootTsx` in `src/lib/animated-shorts/repository.ts` so variant compositions (`Short22Fast`, `Short23Master15`..`Short27Master15`, etc.) and any line referencing deleted episode symbols are completely stripped from `Root.tsx`.
   - Enforce a permanent Vitest architectural test asserting zero `../ep*` imports exist anywhere in `animated-shorts/src/ep*` and simulating deletion of every registered episode in `Root.tsx`.
3. **Independent Voice-Only MP4 Render + Ultra-Fast 2-Image (12 Scenes/Image) Preview**:
   - Fix `src/lib/animated-shorts/runner.ts` `stills` action: pass `--frames=0-(N-1)` (eliminating the 400-frame WebGL over-render bug!), `--public-dir`, `--gl=angle --chrome-mode=chrome-for-testing`, and automatically stitch frames via `animated-shorts/scripts/build-preview-sheets.cjs` into **2 crisp 12-scene contact sheets** (`preview_sheet_1.png` = Cảnh 1–12, `preview_sheet_2.png` = Cảnh 13–24).
   - Fix `runner.ts` `render` action: default `music: false` (so `mix.wav` / `bed.wav` / Step 2 is NEVER required!), pass `--public-dir` + `--gl=angle --chrome-mode=chrome-for-testing`, auto-select `ShortNMaster15` when available for 2× faster native On-Twos rendering, and require ONLY `voice.wav` + video code.
   - Update `src/features/animated-shorts/animated-shorts-panel.tsx`, `repository.ts`, and `/api/animated-shorts/media/[id]/[type]/route.ts` to display the 2×12-scene Preview Contact Sheets front-and-center and make `Tạo Voice`, `Xem Nhanh 2 Ảnh Preview`, and `Render Video MP4 (Chỉ cần Voice)` clearly independent.

## Scope
- **In**: `AGENTS.md`, `.agents/skills/video-style-3d-stickman-cinema/SKILL.md`, `animated-shorts/src/shared/*`, `animated-shorts/src/ep12`..`ep21` (import decoupling only), `animated-shorts/scripts/build-preview-sheets.cjs`, `src/lib/animated-shorts/repository.ts` & `.test.ts`, `src/lib/animated-shorts/runner.ts` & `.test.ts`, `src/app/api/animated-shorts/media/[id]/[type]/route.ts`, `src/features/animated-shorts/animated-shorts-panel.tsx`, governance files.

## Acceptance Criteria
1. **Zero Cross-Episode Imports**: Zero files under `animated-shorts/src/ep*` import from `../ep*`; all shared sets/rigs live under `animated-shorts/src/engine/` or `animated-shorts/src/shared/`.
2. **Safe Episode Deletion**: `stripEpisodeFromRootTsx` removes all imports and compositions (including `ShortNMaster15` / `ShortNFast`) for any deleted episode without leaving dangling identifiers; `tsc --noEmit` on `animated-shorts` (excluding pre-existing unrelated TS props if any — or 0 errors!) and Remotion composition listing succeed.
3. **Fast 2-Sheet Preview**: Running `stills` renders only `0..(shotCount - 1)` frames and generates `preview_sheet_1.png` & `preview_sheet_2.png` (up to 12 labeled scenes per image), served via `/api/animated-shorts/media/[id]/still?sheet=1` and rendered prominently in `AnimatedShortsPanel`.
4. **Voice-Only Independent Render**: `resolveRenderPreset` defaults `music` to `false`, `resolveVoiceCommand` & `AnimatedShortsPanel` default to `zerotts:1.zip` @ `1.2x`, and `Render Video MP4` runs directly with only `voice.wav` (no `sound` or `stills` prerequisite).
5. All Vitest tests pass and `npm run guard:version` outputs `[version-guard] OK`.

## Test Plan
- Vitest suites:
  - `src/lib/animated-shorts/repository.test.ts` (episode isolation guard across real `animated-shorts/src/ep*`, `stripEpisodeFromRootTsx` variant compositions `Short27Master15` / `Short22Fast`, `previewSheetCount` & `resolveAnimatedShortPreviewSheetPath` happy + failure cases)
  - `src/lib/animated-shorts/runner.test.ts` (`zerotts:1.zip @ 1.2x` default, `music: false` voice-only render preset, `ShortNMaster15` resolution, `--frames=0-(N-1)` fast stills args)
- Build 2 preview sheets for `ep27` via `node animated-shorts/scripts/build-preview-sheets.cjs ep27` and verify output PNGs.
- Verify Remotion compositions (`remotion compositions`) compile cleanly after decoupling all `../ep*` imports, plus `npm run guard:version`.

## Test Evidence
- **Vitest Automated Suites (`18/18` passing across `3/3` files in `289ms`)**:
  - `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/lib/animated-shorts/style-skills.test.ts` → **PASS (`18 passed`)**.
  - Verified architectural guard across real `animated-shorts/src/ep*`: **0 cross-episode imports (`../ep*`)** anywhere in the workspace, and simulated `stripEpisodeFromRootTsx` across all 16 registered episodes in `Root.tsx` (`ep12`..`ep27`) with 0 dangling identifiers.
- **TypeScript & Contact Sheet Generation**:
  - `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json` → **0 errors across all episodes & `src/shared/`**.
  - Root `tsc --noEmit` on `animated-shorts` files → **0 errors**.
  - Pre-generated 12-scenes-per-sheet preview contact sheets (`preview_sheet_1.png`, `preview_sheet_2.png`) across all 16 existing episodes (`ep12`..`ep27`) via `node animated-shorts/scripts/build-preview-sheets.cjs <ep>`.
- **Version Guard**:
  - `npm run guard:version` → `[version-guard] OK` (`v0.11.140`).
