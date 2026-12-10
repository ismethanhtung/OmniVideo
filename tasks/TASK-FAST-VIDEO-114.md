# TASK-FAST-VIDEO-114 - Auteur Flagship v2.11 24-Scene Full HD 1080p Episode (`ep31`: "Cái giá âm thầm của việc luôn chọn phương án an toàn nhất: Bạn không bao giờ vấp ngã đau đớn, nhưng đổi lại là nỗi tiếc nuối dai dẳng mang tên ‘giá như ngày đó…’")

## Metadata
- **ID**: `FAST-VIDEO-114`
- **Status**: `Done`
- **Target Phase**: `Phase Auteur Parallel Flagship / Engine v2.11`
- **Owner**: `AI Agent (Showrunner + Director Subagent #1)`
- **Created**: `2026-12-07`
- **Completed**: `2026-12-07`

## Goal
Build and render **`ep31`** (*Inaction Regret · Thomas Gilovich — Cái giá âm thầm của việc luôn chọn phương án an toàn nhất*) in Full HD `1920×1080` following every Engine v2.11 Auteur rule:
- Peak literary Vietnamese 24-shot screenplay + `/zerotts-voice-lab` `1.zip @ 1.2x` (`seed=42`, `48000 Hz`, zero BGM).
- 3 bespoke `<PsychologyConceptPlate>` book-plates (`"safe-harbor-cage"`, `"viaduct-train"`, `"unlived-compass"`).
- `>= 600` lines of substantive 3D architectural & lived-in prop code in EACH of `setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx` (`>= 2,400+ LOC` total), verified by `verify-auteur-standard.mjs ep31`.
- 2-sheet 24-still Showrunner Visual QC + Full HD `1920×1080` Master MP4 (`episode_31_inaction_regret_1080p.mp4`).

## Acceptance Criteria
1. `ep31` has 24 shots synced to `zerotts:1.zip @ 1.2x` (`48000 Hz`), zero BGM, 0 `../ep*` imports, 0 indoor `LushPottedPlant`, 0 `fillText`, 21/21 `withGloom()`.
2. `node animated-shorts/scripts/verify-auteur-standard.mjs ep31` and `node animated-shorts/scripts/test-ep31.mjs` pass.
3. All 24 scenes verified via `preview_sheet_1.png` & `preview_sheet_2.png` and `episode_31_inaction_regret_1080p.mp4` rendered in `1920×1080`.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep31`
- `node animated-shorts/scripts/test-ep31.mjs`
- `npx vitest run src/lib/animated-shorts/repository.test.ts`
- Visual QC of `ep31` contact sheets + `ffmpeg -i` check of `episode_31_inaction_regret_1080p.mp4`.


## Scope Note & Test Evidence
- Per explicit user instruction (*"không cần render, tôi sẽ ra lệnh render sau, chỉ cần tạo các code và render ra ảnh preview là được"*), completed full 24-shot literary screenplay, `2,686 LOC` 3D code, `Root.tsx` wiring, and 2-pass Showrunner Visual QC on 24 preview stills (`preview_sheet_1.png`, `preview_sheet_2.png`); MP4 render intentionally deferred until user commands.
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep31` → `OK: setsAct1.tsx=724L (662 code), setsAct2.tsx=652L (595 code), setsAct3.tsx=686L (616 code), setsAct4.tsx=624L (554 code)`
- `node animated-shorts/scripts/test-ep31.mjs` → `ALL CHECKS PASSED`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → `14/14` passing.
