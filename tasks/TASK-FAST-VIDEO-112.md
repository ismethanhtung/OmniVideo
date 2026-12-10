# TASK-FAST-VIDEO-112 - Persist Auteur Director Cinematography, Literary Peak Screenwriting, Lived-In Real-World Micro-Detail & `>= 600 LOC` per `setsAct1..4.tsx` Rule (`AGENTS.md` + `SKILL.md` v2.11 + Automated Verifier)

## Metadata
- **ID**: `FAST-VIDEO-112`
- **Status**: `Done`
- **Target Phase**: `Governance & Creative Craft v2.11`
- **Owner**: `AI Agent`
- **Created**: `2026-12-06`
- **Completed**: `2026-12-06`

## Goal
Distill and permanently codify the user's upgraded creative & technical quality bar into `AGENTS.md` (§6), `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` (v2.11), and an automated verifier script (`animated-shorts/scripts/verify-auteur-standard.mjs`):
1. **Peak Literary Screenwriting ("Nội dung peak, câu chữ đẳng cấp, đi vào lòng người")**: Sharp, poetic, emotionally piercing Vietnamese writing grounded in concrete everyday human moments — zero generic textbook clichés.
2. **Auteur Film-Director Cinematography & Real-Life Micro-Acting ("Góc quay như đạo diễn có tiếng, như cảnh quay thực tế ngoài đời")**: Dynamic real-world camera blocking (over-the-shoulder with foreground bokeh, frame-within-a-frame through rain-streaked glass/balcony bars/doorframes/bookshelves, foreground parallax dolly tracking, low-angle architectural scale, crane pull-backs) paired with nuanced everyday human micro-actions and multi-layer ambient motion.
3. **Hyper-Detailed Lived-In 3D Worlds & `>= 600 Lines of Code` per Act Set File (`setsAct1.tsx`..`setsAct4.tsx` for `ep30+`)**: Every act set file (`setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx`) in new flagship episodes (`ep30+`) MUST contain **at least `600` lines of substantive 3D architectural, prop, lighting, and environmental micro-detail code** (`>= 2,400+ LOC` of 3D world-building per episode; padding via blank lines or comment blocks is rejected by `verify-auteur-standard.mjs`).

## Scope
- **In**: `AGENTS.md`, `.agents/skills/video-style-3d-stickman-cinema/SKILL.md`, `animated-shorts/scripts/verify-auteur-standard.mjs`, `animated-shorts/scripts/verify-auteur-standard.test.mjs`, governance files.

## Acceptance Criteria
1. `AGENTS.md` (§6) and `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` (§0 Rule 9 & Step 2) clearly codify all 3 pillars (Peak Literary Prose, Auteur Real-World Cinematography & Micro-Acting, and Lived-In Micro-Detail with `>= 600 LOC` per `setsAct1..4.tsx`).
2. `animated-shorts/scripts/verify-auteur-standard.mjs` validates `setsAct1..4.tsx` total lines (`>= 600`) AND substantive code ratio (rejecting comment/blank-line padding), covered by `animated-shorts/scripts/verify-auteur-standard.test.mjs`.
3. All tests pass and `npm run guard:version` outputs `[version-guard] OK`.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.test.mjs`
- `npm run guard:version`


## Test Evidence
- `node animated-shorts/scripts/verify-auteur-standard.test.mjs` → `[verify-auteur-standard.test] ALL 4 ASSERTIONS PASSED`
- `npm run guard:version` → `[version-guard] OK`
