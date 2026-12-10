# TASK-FAST-VIDEO-125 - Authentic Reference-Calibrated Luminous Melancholic Palette (`public/video/1..5.mp4` Telemetry), Concentric Headwear Rig Fix (`hat="cap"` & `"fedora"`), and Full `ep39` Color/Lighting/Headwear Remaster + Royalty-Free BGM Curation

## Metadata
- **ID**: `FAST-VIDEO-125`
- **Status**: `Done`
- **Target Phase**: `Phase Visual Fidelity & Reference Color/Headwear Calibration (Engine v2.13)`
- **Owner**: `AI Agent`
- **Created**: `2026-12-07`

## Goal
1. **Curate Zero-Copyright / Royalty-Free Background Music Recommendations** tailored to melancholic Chinese / felt-piano / guzheng / cello psychological storytelling videos (100% safe for YouTube, TikTok, and Facebook monetization, matching the vibe of `public/musics/1.mp3` & `vprodmusic_asia_bgm`).
2. **Fix Headwear Geometry & Ink Outlines in `OrganicStickman3D.tsx` (`hat="cap"` & `hat="fedora"`)**:
   - Match `public/video/5.mp4` (`@0:47`, `@1:27`, `@2:49`) pixel-for-pixel:
     - `hat="cap"`: Concentric spherical cap fitted snugly onto the skull center (`[0, 0, 0]`, `r ≈ headR * 1.036`, zero floating dome gap), top apex button, curved panel seam ribs, seamlessly attached front/angled visor, 2-tone cel shading (`#41566E`), and crisp `BackSide` `#1A1716` ink outlines.
     - `hat="fedora"`: Lowered snugly onto upper cranium (`y ≈ headR * 0.44` instead of floating at `0.74`), authentic pinched V-dent crown silhouette (`5.mp4 @2:49`), warm rust ribbon band (`#7E3B31`), wide curved brim, and crisp `BackSide` `#1A1716` ink outlines.
3. **Recalibrate Engine `withGloom()` / `moods.ts` & Remaster `ep39` Lighting, Albedo Palette & Character Head Luminance (`meanL` from `0.178` → `0.30–0.36` matching `1.mp4`..`5.mp4`)**:
   - Preserve the signature *wistful / melancholic* ("đượm buồn") gouache soul via desaturated cool slate-blue shadows (`#6E7F96`), dusty plaster/taupe/ochre midtones, atmospheric mist, and gentle vignette — **without crushing scenes into pitch-black darkness**.
   - Remaster all dark shots in `ep39` (`setsAct1..4.tsx` & `Episode.tsx`), re-verify pixel telemetry (`meanL ≈ 0.30..0.36`, zero crushed shots `< 0.22`), and regenerate verified `ep39` preview contact sheets (`ep39_preview_act1_2.png`, `ep39_preview_act3_4.png`).

## Acceptance Criteria
1. `hat="cap"` and `hat="fedora"` sit flush on the head curvature with zero floating gap, crisp ink outlines, and authentic `5.mp4` proportions from front, 3/4, side, and back camera angles (verified visually on `ep39` Cảnh 10, 15, 17, 18).
2. `ep39` 21-shot 3D mean luminance rises from `0.178` (`62.7%` dark pixels) into the authentic `1.mp4`..`5.mp4` envelope (`meanL = 0.30..0.38`, `dark15Pct <= 35%`, every single shot readable, luminous, painterly, and wistfully melancholic).
3. `tsc --noEmit`, `verify-auteur-standard.mjs ep39`, `test-ep39.mjs` (updated with luminance/palette & headwear guards), and Vitest `14/14` pass; skill references (`OrganicStickman3D.tsx`, `moods.ts`) synced byte-for-byte; `npm run guard:version` passes.

## Test Plan
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep39`
- `node animated-shorts/scripts/test-ep39.mjs` (plus regression sweep `test-ep25..ep40.mjs`)
- Pixel luminance & visual inspection of re-rendered `Stills39` (`ep39_preview_act1_2.png` & `ep39_preview_act3_4.png`) + high-res close-up check of `ep39` hat shots (`s10.png`, `s15.png`, `s17.png`, `s18.png`).
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` & `npm run guard:version`.


## Test Evidence
- **108-Frame Reference Telemetry vs Remastered `ep39`**:
  - Reference `public/video/1.mp4`..`5.mp4`: `meanL = 0.274..0.375` (`1.mp4 = 0.338`, `3.mp4 = 0.375`, `5.mp4 = 0.319`, `dark15Pct = 29%..35%`).
  - Old `ep39` (before v2.13): `meanL = 0.178`, `p50 = 0.131`, `p90 = 0.367`, `dark15Pct = 62.7%` (`S04=0.06`, `S07=0.05`, `S05=0.08`, `S08=0.08`).
  - Remastered `ep39` (Engine v2.13): **`meanL = 0.367`, `p50 = 0.349`, `p90 = 0.600`, `dark15Pct = 14.8%`, `mid35Pct = 48.4%`** (every single 3D shot `meanL >= 0.28`, zero dark mud, 100% wistful painterly gouache harmony).
- **1080p Headwear Inspection (`5.mp4 @0:47, @1:27, @2:49` parity)**:
  - Full-res `1920×1080` inspection of `s10.png`, `s15.png`, `s18.png` + `ep39_preview_act1_2.png` & `ep39_preview_act3_4.png` verified concentric skull-hugging `capDome` (`[0,0,0]`, `capR = headR * 1.036`), crisp `BackSide` ink outline, top apex button, meridian panel seams, and rim-pivoted curved visor (`castShadow={false}`) with zero floating gap and zero eye-blotch shadow.
- **Automated Test Suites**:
  - `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json` → `0` errors.
  - `node animated-shorts/scripts/verify-auteur-standard.mjs ep39` → `OK` (`723L / 624L / 633L / 610L`).
  - `node animated-shorts/scripts/test-ep25.mjs` .. `test-ep40.mjs` → **`16/16` ALL CHECKS PASSED** (including new v2.13 headwear & palette assertions in `test-ep39.mjs`).
  - `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts` → **`14/14` passed**.
  - `npm run guard:version` (`v0.11.145`) → `[version-guard] OK`.
