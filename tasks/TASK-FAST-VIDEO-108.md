# TASK-FAST-VIDEO-108 - Exact `/zerotts-voice-lab` Voice Pipeline Alignment (`1.zip`, `1.2x`, `seed=42`, `sentenceSilence=0.2`, Self-Contained Single-Process Batch Synthesis, Zero BGM Rule) + Drag-and-Drop Video & Persistent Music Mixer in Video Tools

## Metadata
- **ID**: `FAST-VIDEO-108`
- **Status**: `Done`
- **Target Phase**: `Phase Setup / Audio & Video Tools`
- **Owner**: `AI Agent`
- **Created**: `2026-12-05`

## Goal
1. **Permanent Zero-BGM Rule**: Codify in `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` that the agent NEVER generates or inserts background music — only clean ZeroTTS narration; the user mixes their own chosen music via Video Tools.
2. **100% Exact `/zerotts-voice-lab` Voice Pipeline & Config**:
   - Fix `src/lib/multilingual-audio/zerotts-runner.py` `apply_audio_speed` `ffmpeg` discovery so `repo_root/node_modules/ffmpeg-static/ffmpeg` is ALWAYS found regardless of `cwd`, ensuring pitch-preserving `atempo=1.2` never silently skips.
   - Add `--action synthesize-shots` (`--shots-json`, `--timing-output`) to `zerotts-runner.py` and rewrite `animated-shorts/scripts/voice-zerotts.mjs` so episode synthesis uses the **EXACT SAME** config & untouched neural audio pipeline as `http://localhost:3000/zerotts-voice-lab`:
     - `voice = "/Users/thanhtung/Downloads/tung/OmniVideo/public/clone /1.zip"` (`1.zip` default!)
     - `speed = 1.2`, `normalizeVi = true`, `modelId = "zeroweight-ai/ZeroTTS"`, `sentenceSilence = 0.2`, `cfgScale = 1.0`, `seed = 42`, `temperature = 0.8`, `topP = 0.95`, `audioRepetitionPenalty = 1.2`
     - Single-process model load (**zero port `50123` required!**) + untouched `zerotts.audio.concat_with_silence` + `tts.save_audio` + `ffmpeg atempo=1.2` (removing `voice-zerotts.mjs`'s old consonant-chopping `trimSilence` and peak distortion!).
   - Verify on the user's exact benchmark paragraph (`voice_test_1zip_12x.wav` matching `~34.38s` 48kHz Voice Lab output) AND re-synthesize `ep27/voice.wav` + re-render `episode_27_adult_friendship_1080p.mp4` with the new crisp `1.zip @ 1.2x` voice!
3. **Video Tools (`VideoSplitterPanel`) Drag-and-Drop Video + Persistent Music Library & Mixer**:
   - Extend `src/app/api/video-processing/background-music/route.ts` with `POST` (drag-and-drop / file upload saving music directly into `public/musics/` so uploaded songs persist permanently in the selectable library across sessions!) and `DELETE` (safe track removal), guarded by `requireWriteAccess`.
   - Build `src/lib/video-processing/video-music-mix.ts` + `src/app/api/video-processing/mix-music/route.ts` using fast lossless-video FFmpeg stream-copy (`-c:v copy`) + AAC 48kHz audio mixing supporting: original video volume (`0%–200%` + mute toggle), music volume (`0%–150%` + quick presets), skip music intro (`musicTrimStartSeconds`), video start delay (`musicDelaySeconds`), auto-loop (`loopMusic`), and smooth `fadeInSeconds` / `fadeOutSeconds`.
   - Add the **Ghép Nhạc Vào Video (Add Music to Video)** drag-and-drop card + saved music library picker + live synchronized browser preview to `src/features/video-processing/video-splitter-panel.tsx` while keeping Split & Merge 100% intact.

## Scope
- **In**: `.agents/skills/video-style-3d-stickman-cinema/SKILL.md`, `src/lib/multilingual-audio/zerotts-runner.py`, `src/lib/multilingual-audio/zerotts-runner.test.ts`, `animated-shorts/scripts/voice-zerotts.mjs`, `animated-shorts/public/ep27/voice.wav`, `animated-shorts/episodes/ep27/timing.json`, `animated-shorts/episodes/ep27/out/episode_27_adult_friendship_1080p.mp4`, `src/app/api/video-processing/background-music/`, `src/lib/video-processing/video-music-mix.ts`, `src/lib/video-processing/video-music-mix.test.ts`, `src/app/api/video-processing/mix-music/`, `src/features/video-processing/video-splitter-panel.tsx`, `src/features/video-processing/video-splitter-panel.test.ts`, governance files.
- **Out**: `ep15` and `ep16` (untouched).

## Acceptance Criteria
1. `SKILL.md` explicitly mandates Voice-Only (ZERO agent-generated BGM) and exact `/zerotts-voice-lab` defaults (`1.zip`, `speed=1.2`, `seed=42`, `sentenceSilence=0.2`, `cfgScale=1.0`, `normalizeVi=true`, zero port `50123` required).
2. Synthesizing the user's benchmark paragraph produces a clean `48000 Hz` WAV (`~34.38s`) matching `/zerotts-voice-lab`; `ep27/voice.wav` and `episode_27_adult_friendship_1080p.mp4` are regenerated with `1.zip @ 1.2x` and verified cleanly.
3. Uploading a music file via `POST /api/video-processing/background-music` persists it to `public/musics/` and immediately returns it in `GET /api/video-processing/background-music` (with validation & public-demo write-guard failure tests).
4. Mixing a video + music track via `/api/video-processing/mix-music` produces a valid MP4 (`-c:v copy` + mixed AAC audio) both when the video has existing voice audio and when the video has no audio stream or original audio is muted.
5. `VideoSplitterPanel` ("Video Tools") provides drag-and-drop video upload, drag-and-drop music upload (auto-saved to `public/musics/`), instant selection from saved music list with inline preview, volume/loop/trim/fade controls, live browser sync preview, and 1-click MP4 export, while passing all unit/integration tests and `npm run guard:version`.

## Test Plan
- Vitest unit & route tests:
  - `src/lib/multilingual-audio/zerotts-runner.test.ts` (including `ffmpeg` path resolution & `synthesize-shots` CLI verification)
  - `src/app/api/video-processing/background-music/route.test.ts` (`GET` list + `POST` upload persistence + invalid extension/demo-write failure cases + `DELETE`)
  - `src/lib/video-processing/video-music-mix.test.ts` & `src/app/api/video-processing/mix-music/route.test.ts` (happy path with voice + muted/silent video path + validation failure cases)
  - `src/features/video-processing/video-splitter-panel.test.ts`
- Benchmark voice synthesis check (`voice_test_1zip_12x.wav`) + `ep27` full voice & 1080p render verification + `npm run guard:version`.

## Test Evidence
- **Vitest Automated Suites (`23/23` tests passing across `5/5` files in `739ms`)**:
  - `npx vitest run src/lib/multilingual-audio/zerotts-runner.test.ts src/app/api/video-processing/background-music/route.test.ts src/lib/video-processing/video-music-mix.test.ts src/app/api/video-processing/mix-music/route.test.ts src/features/video-processing/video-splitter-panel.test.ts` → **PASS (`23 passed`)**.
- **Exact `/zerotts-voice-lab` Benchmark Verification (`animated-shorts/public/voice_test_1zip_12x.wav`)**:
  - Synthesized the user's exact reference paragraph with `1.zip`, `speed = 1.2`, `normalizeVi = true`, `seed = 42`, `cfgScale = 1.0`, `sentenceSilence = 0.2` → **`34.379s` (`00:34.38`), `3.15 MB`, `48000 Hz`** (matching `/zerotts-voice-lab` `00:34.378` / `3.15 MB` / `48000 Hz` within `1ms`, zero port `50123` daemon needed!).
- **`ep27` Full Re-Voice & Full HD `1920×1080` Master Re-Render**:
  - `node animated-shorts/scripts/voice-zerotts.mjs ep27 1.zip 1.2` → regenerated `animated-shorts/public/ep27/voice.wav` (`193.28s @ 48000Hz`) + `animated-shorts/episodes/ep27/timing.json`.
  - `node animated-shorts/scripts/test-ep27.mjs` → **ALL CHECKS PASSED** (`timing.voice === "zerotts:1.zip"`, `speed === 1.2`, `seed === 42`, 21 pure-visual 3D shots + 3 `<PsychologyConceptPlate>`, 0 indoor potted plants, 0 walk-in-place).
  - Rendered Full HD `1920×1080` master `animated-shorts/episodes/ep27/out/episode_27_adult_friendship_1080p.mp4` (`272.2 MB`, `00:03:14.94`, `h264 1920x1080 15fps`, `aac 48000Hz stereo 317 kb/s`, pure voiceover with ZERO BGM).
- **Typecheck & Version Guard**:
  - `npx tsc --noEmit` → `0` errors across all touched files.
  - `npm run guard:version` → `[version-guard] OK` (`v0.11.139`).
