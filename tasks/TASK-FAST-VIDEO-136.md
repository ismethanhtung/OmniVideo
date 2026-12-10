# TASK-FAST-VIDEO-136 - Auteur v3.1 Episode `ep47` — Đố Kỵ Bán Kính Gần & Ham Muốn Bắt Chước (Mimetic Desire · René Girard)

## Metadata
- **ID**: `FAST-VIDEO-136`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep47)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep47` (*“Tại sao con người hiếm khi ghen tị với tỷ phú trên tivi, nhưng lại mất ngủ khi thấy đứa bạn ngồi bàn bên cạnh giàu lên?”* · `Mimetic Desire · René Girard & Proximity Envy`) featuring 1.8m urban alley balcony glare vs distant skyline calm, twin office desk comparison sets, 6–7 surreal mimetic triangle & magnifying-glass mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`mimetic-triangle-gaze`, `proximity-balcony-glare`, `own-horizon-window`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep47` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep47.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep47`
- `node animated-shorts/scripts/test-ep47.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep47` & `test-ep47.mjs`: `ALL CHECKS PASSED` (`2,705 LOC` / `2,501` code lines across `setsAct1..4.tsx` [`726L, 663L, 660L, 656L`], `11` `cam.waypoints` spline shots, `7` `choreographPath` shots, `7` locked `<CarriedProp>` props, `18` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-a`).
- Registered `Short47`, `Short47Master15`, `Stills47` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
