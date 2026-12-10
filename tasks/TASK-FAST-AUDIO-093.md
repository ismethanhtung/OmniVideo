# TASK-FAST-AUDIO-093

- **ID**: `FAST-AUDIO-093`
- **Status**: `Review`
- **Owner**: Antigravity
- **Goal**: Clean up low-quality procedural sine-wave tracks from `public/musics/` (keeping the original 3 tracks), replace Music Studio with 10 emotional C-pop / Asian healing OST instrumental presets modeled after `1.mp3`, and upgrade `scripts/generate-music-track.py` + EC2 Spot scripts to real neural AI music generation (`facebook/musicgen-stereo-small` via PyTorch + Transformers) with per-track EC2 progress.

## Acceptance Criteria

1. Only the first 3 original tracks remain in `public/musics/` (`1.mp3`, `vprodmusic_asia_bgm-across-the-rivers-of-asia-143602.mp3`, `vprodmusic_asia_bgm-mid-autumn-festival-144765.mp3`).
2. `MUSIC_STUDIO_PRESETS` contains exactly 5 distinct presets modeled on `1.mp3`'s modern Chinese youth pop (`Nhạc trẻ China`) style with Solo Violin as the main lead instrument (88–100 BPM, bright piano, guitar, crisp pop drums, 100% instrumental).
3. `scripts/generate-music-track.py` uses `facebook/musicgen-stereo-small` (HuggingFace `transformers` + `torch`, auto CUDA/MPS/CPU) with `guidance_scale=3.8`, 26s Verse + Chorus sections stitched with 2.2s equal-power stereo crossfades, and FFmpeg studio mastering (`2.8 kHz` violin presence EQ, `-14 LUFS`, 256kbps stereo MP3), matching all 5 preset IDs.
4. `src/features/music-studio/music-studio-panel.tsx` and `src/app/api/music-studio/tracks/route.ts` support sequential per-track EC2 generation with live progress (`i/N`) and long-running AI timeouts so generating all 10 tracks on EC2 never times out.
5. `omnivideo-shorts-cpu-spot.sh` and `omnivideo-shorts-gpu-spot.sh` install `torch transformers scipy` in `.venv` so EC2 workers can run MusicGen immediately.

## Test Plan

- `npx vitest run src/lib/music-studio/presets.test.ts`
- `.venv/bin/python3 -m py_compile scripts/generate-music-track.py`
- `npx tsc --noEmit`
- `npm run guard:version`
