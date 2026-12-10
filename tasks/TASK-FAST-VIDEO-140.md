# TASK-FAST-VIDEO-140 - Auteur v3.1 Episode `ep51` — Tâm Lý Đám Đông Vô Tội & 100 Viên Sỏi (Diffusion of Responsibility · Albert Bandura)

## Metadata
- **ID**: `FAST-VIDEO-140`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep51)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep51` (*“Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’: Khi 100 người cùng ném một viên sỏi nhỏ, không ai nghĩ mình là kẻ giết người.”* · `Diffusion of Responsibility & Moral Disengagement · Albert Bandura`) featuring four-sided nocturnal apartment courtyard well, 100 phone-lit windows flicking embers into a crushing meteor over a wet alley kiosk, morning bakery crowd irony, 6–7 surreal meteor-funnel & 100-finger pendulum mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`hundred-innocent-pebbles`, `diluted-guilt-shield`, `one-hand-stops-stone`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep51` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep51.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep51`
- `node animated-shorts/scripts/test-ep51.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep51` & `test-ep51.mjs`: `ALL CHECKS PASSED` (`2,862 LOC` / `2,656` code lines across `setsAct1..4.tsx` [`842L, 680L, 676L, 664L`], `11` `cam.waypoints` spline shots, `7` `choreographPath` shots, `10` locked `<CarriedProp>` props, `20` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-b`).
- Registered `Short51`, `Short51Master15`, `Stills51` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
