# TASK-FAST-VIDEO-137 - Auteur v3.1 Episode `ep48` — Nghịch Lý “Người Tốt Nổi Giận” (Expectation Anchoring & Gain-Loss Asymmetry · Aronson)

## Metadata
- **ID**: `FAST-VIDEO-137`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep48)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep48` (*“Nghịch lý ‘Người tốt nổi giận’: Tại sao một người hiền lành suốt 10 năm chỉ cần từ chối 1 lần sẽ lập tức bị coi là kẻ xấu, còn kẻ xấu chỉ cần tử tế 1 lần lại được tung hô như thánh nhân?”* · `Expectation Anchoring & Gain-Loss Asymmetry · Elliot Aronson`) featuring `<MonumentalBalanceScale3D>`, office archive & rainy courtyard moving sets, 6–7 surreal balance-scale & human-footbridge mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`ninety-nine-white-bricks`, `villain-single-candle`, `healthy-thorn-boundary`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep48` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep48.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep48`
- `node animated-shorts/scripts/test-ep48.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep48` & `test-ep48.mjs`: `ALL CHECKS PASSED` (`2,744 LOC` / `2,562` code lines across `setsAct1..4.tsx` [`748L, 668L, 666L, 662L`], `12` `cam.waypoints` spline shots, `9` `choreographPath` shots, `9` locked `<CarriedProp>` props, `20` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-a`).
- Registered `Short48`, `Short48Master15`, `Stills48` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
