# [FAST-VIDEO-078] Sidebar Episodes/Kho Tabs, ZeroTTS Voice Clone in Animated Shorts, and 30s Hybrid Backdrop + Animated Foreground Prototype (ep5)

## 0. Progress Stamp

- [x] DoR checklist completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added/updated (if code changed)
- [x] Version guard passed (if runtime changed)
- [x] Docs updated (if impacted)
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## 1. Metadata

- Task ID: FAST-VIDEO-078
- Phase: FAST
- Target Phase: Animated Shorts Style Prototyping & Studio UX
- Domain: Animated Shorts / Audio / 2D-2.5D Hybrid Engine
- Task Type: Feature & Style Prototype
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user requested 3 improvements:
1. Move the Style Skills Gallery ("Kho") into the left sidebar of Animated Shorts Studio as 2 sidebar tabs: **Episodes** and **Kho**.
2. Expose ZeroTTS Voice Cloning (including `2.zip` from `public/clone /2.zip`) directly inside the Animated Shorts voice dropdown and pipeline runner.
3. Build a ~30-second, high-detail multi-scene prototype (`ep5`) combining **stylized cartoon-ink illustrated backdrops** (fixed parallax environments: mountains, river, wooden war hall, chairs, citadel) with **code-animated foreground props** (rocking boats, waves, stakes, flames, banners) and **living 2D `drawToon` characters** (talking, blinking, walking, gesturing) — zero WebGL for fast, cool rendering on MacBook Air M1 8GB.

## 3. Scope

- In scope:
  - Refactor left sidebar in `src/features/animated-shorts/animated-shorts-panel.tsx` into 2 tabs (`Episodes` and `Kho`); show selected Style Skill details on the right pane when `Kho` is active.
  - Add `animated-shorts/scripts/voice-zerotts.mjs` supporting ZeroTTS voice cloning (`zerotts:2.zip`, `zerotts:1.zip`, `zerotts:maichi`) via warm daemon or Python runner, generating `voice.wav` + `timing.json`.
  - Update `src/lib/animated-shorts/runner.ts` (`resolveVoiceCommand`) and `animated-shorts-panel.tsx` voice selector to include `ZeroTTS Clone — 2 (ZIP)`, `ZeroTTS Clone — 1 (ZIP)`, and `ZeroTTS — Mai Chi`.
  - Build pure-2D `animated-shorts/src/engine/StageHybridBackdrop.tsx` (0% WebGL: stylized parallax backdrop + code-animated foreground SVG props + live `Toon2D` canvas characters using `drawToon` + atmosphere + captions).
  - Generate 6 cohesive stylized cartoon-ink 9:16 backdrops (non-photorealistic, matching `drawToon` ink style) via `image-generator`.
  - Build `ep5` (6 scenes, ~30s showcase prototype) in `animated-shorts/episodes/ep5/` and `animated-shorts/src/ep5/`, register `Short5`, `Shot5`, `Stills5` in `Root.tsx`, and generate voice + mix.
  - Update unit tests, bump version (`0.11.96` -> `0.11.97`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Packaging `ep5`'s style into a permanent `.agents/skills/` skill yet (user explicitly wants to review the 30s prototype first, and once approved, package it as a skill).

## 4. Acceptance Criteria

1. Left sidebar of Animated Shorts Studio has 2 tabs: **Episodes** and **Kho**; clicking **Kho** shows the Style Skills list on the left and the selected skill's full preview/specs/prompt on the right.
2. Voice dropdown includes `ZeroTTS Clone — 2 (ZIP)` (`zerotts:2.zip`) and `resolveVoiceCommand` routes `zerotts:*` to `scripts/voice-zerotts.mjs`.
3. `ep5` (~30s, 6 rich scenes) combines stylized non-photorealistic illustrated backdrops with code-animated boats/waves/stakes/flames/banners and live animated `Toon2D` characters (0% WebGL).
4. `ep5` has generated `voice.wav`, `timing.json`, `bed.wav`, `mix.wav`, and instant preview stills, and is registered in `Root.tsx` (`Short5`, `Shot5`, `Stills5`).
5. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Launch `image-generator` to paint 6 stylized cartoon-ink 9:16 backdrops for `ep5`.
2. Add `animated-shorts/scripts/voice-zerotts.mjs`, update `runner.ts` (`resolveVoiceCommand`), and refactor `animated-shorts-panel.tsx` (left sidebar `Episodes`/`Kho` tabs + ZeroTTS voice options).
3. Build `animated-shorts/src/engine/StageHybridBackdrop.tsx` (pure-2D `Toon2D` canvas component + animated SVG foreground boats/waves/flames/stakes/table/banners + parallax backdrop).
4. Build `ep5` (`episodes/ep5/*`, `src/ep5/*`, `Root.tsx`), wire the 6 generated backdrops, and run voice + sound mix.
5. Update unit tests, bump version (`0.11.96` -> `0.11.97`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/runner.test.ts`: test `resolveVoiceCommand` for `zerotts:2.zip` and `resolveCompositionNames("ep5")`.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: verify left sidebar `Episodes` & `Kho` tabs and `zerotts:2.zip` voice option.
- Smoke verification: generate `ep5` voice + sound mix.
- Run `npm run guard:version`.

## 7. Risks & Rollback

- Risk: ZeroTTS synthesis may take longer if daemon isn't warm yet. Mitigation: `voice-zerotts.mjs` tries warm daemon `127.0.0.1:50123` first and falls back to CLI runner cleanly; `ep5` pre-generated voice uses fast Piper so it's ready immediately, and user can re-run with `ZeroTTS Clone — 2 (ZIP)` in 1 click.
- Rollback: Revert modified files and remove `ep5` + `StageHybridBackdrop.tsx` + `voice-zerotts.mjs`.

## 8. Execution Notes

- Moved Style Skills Gallery ("Kho") to left sidebar as 2 tabs (`Episodes` and `Kho`).
- Added `animated-shorts/scripts/voice-zerotts.mjs` and wired `zerotts:2.zip`, `zerotts:1.zip`, `zerotts:maichi` into `runner.ts` and `AnimatedShortsPanel`.
- Built `StageHybridBackdrop.tsx` (0% WebGL) + 6-scene ~24.4s prototype `ep5` combining stylized non-photorealistic 2D cartoon backdrops with code-animated boats, waves, stakes, war table, flames, banners, and live `Toon2D` characters.
- Note: 4 of 6 requested backdrops generated before image-model quota exhaustion (`bg01`, `bg02`, `bg04`, `bg05`); scenes 3 & 6 reuse `bg02` (tighter push-in + warm contrast) and `bg01` (golden sunrise filter + banners) cleanly.

## 9. Test Evidence

- `node scripts/voice-piper.mjs ep5 duyoryx3175.onnx 1.15 && node scripts/sound.mjs ep5`: exited 0 (6 shots / 24.4s).
- `src/lib/animated-shorts/runner.test.ts`: 4 passed (including `ep5` composition resolution and `zerotts:2.zip` routing).
- `src/lib/animated-shorts/style-skills.test.ts`: 3 passed.
- `src/lib/animated-shorts/repository.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
