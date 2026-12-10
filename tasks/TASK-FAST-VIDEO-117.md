# TASK-FAST-VIDEO-117 - Anti-Table-Clipping Seated Geometry Rule (`AGENTS.md` + `SKILL.md` v2.12) & Cross-Episode 3D Furniture-Clipping Audit/Fix (`ep25`..`ep33`) + Parallel 7-Episode Auteur Build (`ep34`..`ep40`, `FAST-VIDEO-118`..`124`)

## Metadata
- **ID**: `FAST-VIDEO-117` (Umbrella Governance + QA Audit; paired with `FAST-VIDEO-118`..`FAST-VIDEO-124` for `ep34`..`ep40`)
- **Status**: `Done`
- **Target Phase**: `Phase Multi-Agent Auteur Scale & Zero-Clipping QA / Engine v2.12`
- **Owner**: `AI Agent (Showrunner + 8 Parallel Subagents)`
- **Created**: `2026-12-07`

## Goal
1. **Codify & Enforce Zero Table/Furniture Body Clipping (`v2.12`)**:
   - Permanently codify the seated desk/table clearance rule (`heroZ <= deskZ - deskDepth/2 - 0.08`, open 4-leg under-desk space, ban standing poses like `POSES.handsCheeks` while seated behind a desk) in `AGENTS.md` (§6.8) and `SKILL.md` (§0.10).
   - Run a dedicated **Cross-Episode 3D Collision & Table-Clipping QA Subagent** across existing episodes (`ep25`..`ep33`, explicitly fixing `ep32` Shot #7 and any other desk/table/counter intersections across `ep25`..`ep33`) and re-render updated preview contact sheets (`ep32_preview_act1_2.png`, etc.).
2. **Build 7 Brand-New Auteur v2.12 Episodes in Parallel (`ep34`..`ep40` — Code + Verified 2-Sheet Previews, No MP4 Render Yet)**:
   - `FAST-VIDEO-118` (`ep34`): *The Paradox of Choice · Barry Schwartz* — "Tại sao càng có nhiều lựa chọn trong tay, người hiện đại lại càng ít thấy mãn nguyện với cuộc đời mình đang sống?"
   - `FAST-VIDEO-119` (`ep35`): *Impostor Phenomenon · Clance & Imes* — "Hội chứng ‘kẻ mạo danh’: Tại sao càng bước lên cao và được khen ngợi, trong lòng bạn lại càng nơm nớp sợ một ngày người ta phát hiện ra mình không giỏi đến thế?"
   - `FAST-VIDEO-120` (`ep36`): *Hyper-Reflexivity & Rumination Loop* — "Sự kiệt sức của việc ‘tự giám sát bản thân’: Khi bạn vừa là diễn viên vừa là vị giám khảo khắc nghiệt nhất ngồi chấm điểm từng câu nói lỡ lời của mình suốt cả đêm."
   - `FAST-VIDEO-121` (`ep37`): *Conformity Threat & Projected Fear* — "Tại sao ta thường ngưỡng mộ sự tự do của một người sống khác biệt, nhưng lại ngầm phán xét ngay khi người thân cạnh mình muốn bước ra khỏi khuôn mẫu?"
   - `FAST-VIDEO-122` (`ep38`): *Betrayal Blindness & Self-Abandonment* — "Ranh giới mong manh giữa ‘bao dung’ và ‘tự phản bội bản thân’: Tha thứ quá nhiều lần cho cùng một vết cắt không làm người kia tốt lên, chỉ làm bạn quen với việc bị đau."
   - `FAST-VIDEO-123` (`ep39`): *Ripple Effect of Micro-Kindness* — "Sức mạnh của ‘sự tử tế vô danh’: Bạn không bao giờ biết một cái giữ cửa thang máy hay một câu hỏi thăm thật lòng đã cứu vớt ngày tồi tệ nhất của một người lạ như thế nào."
   - `FAST-VIDEO-124` (`ep40`): *Solitude Capacity · Donald Winnicott* — "Đỉnh cao của sự trưởng thành là học được cách ‘vui một mình mà không cô độc, ở giữa đám đông mà không đánh mất mình’."

## Acceptance Criteria
1. All existing desk/table clipping bugs (including `ep32` Shot #7 and any others found in `ep25`..`ep33`) fixed and re-verified on preview sheets.
2. `ep34`..`ep40` each pass `verify-auteur-standard.mjs` (`>= 600L` & `>= 500` substantive code lines in EACH `setsAct1..4.tsx`), `test-ep34..40.mjs`, zero table-clipping, `tsc --noEmit`, and `14/14` Vitest episode-isolation & runner tests.
3. All `7 × 2 = 14` new preview contact sheets (`ep34`..`ep40`) + refreshed fixed preview sheets rendered and visually inspected by the Showrunner (MP4 rendering deferred per user command).

## Test Plan
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep34..ep40`
- `node animated-shorts/scripts/test-ep30..ep40.mjs`
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`
- Showrunner visual inspection of fixed `ep32` Shot #7 + all 14 new preview sheets (`ep34`..`ep40`) + `npm run guard:version`.


## Test Evidence
- **TypeScript (`animated-shorts`)**: `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json` → `exit 0` (`0` errors across `ep10`..`ep40`).
- **Auteur `>= 600 LOC` Verifier**: `verify-auteur-standard.mjs` passed for ALL `ep30`..`ep40` (`11/11` episodes; `18,507 LOC` across `ep34`..`ep40` `setsAct1..4.tsx` alone) + `node --test animated-shorts/scripts/verify-auteur-standard.test.mjs` (`4/4` assertions passed).
- **Episode Structural & Style Tests**: `test-ep25.mjs` .. `test-ep40.mjs` → **`16/16` ALL CHECKS PASSED** (`0` cross-episode imports, `0` indoor potted plants, `0` furniture/table clipping, `21/21` `<Stage>` wrapped in `withGloom()`, `1.zip @ 1.2x` Voice Lab parity).
- **Skill Reference Sync**: `cmp -s` confirmed `fx2d.tsx` (with 21 new motifs) and `poseRig.ts` (`POSES.sitHandsCheeks`) match `.agents/skills/video-style-3d-stickman-cinema/references/` byte-for-byte.
- **Vitest Studio Suite**: `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → **`14/14` passed**.
- **Visual Preview Sheet QC**: Showrunner visually inspected all `14` new 12-scene contact sheets (`ep34`..`ep40`) plus refreshed `ep31`, `ep32` (confirming Shot #7 & Shots 14/16/17/18/20/21/24 100% clean), and `ep33` preview sheets (`20` sheets / `240` rendered stills inspected).
- **Version Guard**: `npm run guard:version` (`v0.11.144`) → `[version-guard] OK`.
