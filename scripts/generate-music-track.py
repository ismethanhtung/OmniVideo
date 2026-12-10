#!/usr/bin/env python3
"""
OmniVideo Music Studio — AI Neural Stereo Music Generator (Meta MusicGen).
Generates studio-quality, violin-led modern Chinese Youth Pop (Nhạc trẻ China / C-Pop)
instrumentals modeled on public/musics/1.mp3 using `facebook/musicgen-stereo-small`
(auto-accelerated on EC2 NVIDIA CUDA GPU, Apple MPS, or multi-core ARM64/x86 CPU).

Features:
- Prominent expressive Solo Violin lead carrying catchy C-pop melodies over modern
  Mandopop piano chords, clean guitar, melodic bass, and crisp pop drums (88–100 BPM).
- Dual-section musical arrangement (Verse + Chorus) in the same key and BPM,
  stitched with 2.2s equal-power stereo crossfades.
- FFmpeg studio mastering chain with violin presence clarity, punchy pop glue
  compression, and -14 LUFS 256kbps stereo MP3 output.

Usage:
  python3 scripts/generate-music-track.py \
    --preset china-youth-violin-pop \
    --duration 180 \
    --seed 42 \
    --output public/musics/china-youth-violin-pop_180s_s42.mp3
"""

import argparse
import os
import subprocess
import sys
import tempfile
import wave
import numpy as np

DEFAULT_MODEL = os.environ.get(
    "OMNIVIDEO_MUSICGEN_MODEL", "facebook/musicgen-stereo-small"
)

PRESETS: dict[str, dict[str, str | int]] = {
    "china-youth-violin-pop": {
        "bpm": 96,
        "key": "C major",
        "verse": (
            "Modern upbeat Chinese pop song instrumental in C major at 96 BPM, "
            "prominent expressive solo violin playing a catchy lyrical Mandopop lead melody, "
            "bright grand piano chords, strummed acoustic guitar, punchy electric bass, "
            "crisp modern pop drum beat with kick snare and hi-hats, youthful romantic C-pop radio production, "
            "no ambient pads, pure instrumental, no vocals, no singing"
        ),
        "chorus": (
            "Catchy soaring modern Chinese youth pop chorus instrumental in C major at 96 BPM, "
            "passionate solo violin lead melody front and center with lush pop strings, "
            "bright driving piano chords, clean electric guitar and acoustic guitar strums, "
            "energetic crisp modern Mandopop drum kit and melodic bassline, radio-ready C-pop hit feel, "
            "pure instrumental, no vocals, no singing"
        ),
    },
    "china-campus-romance-violin": {
        "bpm": 92,
        "key": "G major",
        "verse": (
            "Sweet nostalgic modern Chinese youth pop instrumental in G major at 92 BPM, "
            "singing solo violin carrying a tender memorable pop melody, "
            "sparkling bright piano arpeggios, clean electric guitar plucks, warm bass guitar, "
            "steady crisp mid-tempo pop drum groove, romantic Chinese campus drama soundtrack vibe, "
            "pure instrumental, no vocals, no singing"
        ),
        "chorus": (
            "Emotional uplifting Mandopop romance chorus instrumental in G major at 92 BPM, "
            "expressive high-register solo violin lead hook backed by warm violin section, "
            "full bright grand piano chords, rhythmic acoustic guitar, snappy modern pop drums and warm bass, "
            "sweet youthful Chinese pop song arrangement, studio stereo mix, pure instrumental, no vocals, no singing"
        ),
    },
    "china-guofeng-violin-beat": {
        "bpm": 94,
        "key": "D major",
        "verse": (
            "Modern Chinese Guofeng youth pop instrumental in D major pentatonic at 94 BPM, "
            "prominent expressive solo violin playing an East Asian pentatonic pop melody, "
            "delicate bright guzheng plucks, modern grand piano chords, tight electric bass, "
            "crisp contemporary pop drum beat with snappy snare, stylish modern C-pop production, "
            "pure instrumental, no vocals, no singing"
        ),
        "chorus": (
            "Energetic catchy modern Chinese Guofeng pop chorus instrumental in D major pentatonic at 94 BPM, "
            "soaring virtuosic solo violin and Chinese string ensemble playing the main hook, "
            "sparkling guzheng arpeggios, driving piano chords, punchy modern pop-rock drums and deep bass, "
            "youthful hit C-pop anthem energy, pure instrumental, no vocals, no singing"
        ),
    },
    "china-city-breeze-violin": {
        "bpm": 100,
        "key": "F major",
        "verse": (
            "Fresh upbeat modern urban Chinese pop instrumental in F major at 100 BPM, "
            "bright rhythmic solo violin playing a catchy modern pop riff, "
            "bouncy piano chords, clean funk-pop electric guitar rhythm, groovy electric bass, "
            "tight crisp modern pop-RnB drum groove, vibrant city night youth vibe, "
            "pure instrumental, no vocals, no singing"
        ),
        "chorus": (
            "Feel-good modern C-pop chorus instrumental in F major at 100 BPM, "
            "soaring catchy solo violin lead melody with bright string harmonies, "
            "punchy grand piano, layered clean electric guitars, crisp upbeat pop drum kit and groovy bassline, "
            "polished contemporary Chinese pop production, pure instrumental, no vocals, no singing"
        ),
    },
    "china-starlight-chorus-violin": {
        "bpm": 88,
        "key": "Eb major",
        "verse": (
            "Heartfelt modern Chinese pop ballad instrumental in Eb major at 88 BPM, "
            "expressive emotional solo violin playing a lyrical singing melody, "
            "resonant bright grand piano chords, clean electric guitar arpeggios, warm bass, "
            "steady crisp modern pop-ballad drum beat, cinematic Mandopop chart style, "
            "pure instrumental, no vocals, no singing"
        ),
        "chorus": (
            "Anthemic emotional Chinese pop-rock chorus instrumental in Eb major at 88 BPM, "
            "powerful soaring solo violin lead with full modern orchestral strings, "
            "rich grand piano chords, driving clean electric and acoustic guitars, "
            "punchy live pop-rock drums and deep melodic bass, uplifting C-pop climax, "
            "pure instrumental, no vocals, no singing"
        ),
    },
}


def load_musicgen(model_id: str):
    try:
        import torch
        from transformers import AutoProcessor, MusicgenForConditionalGeneration
    except ImportError as exc:
        raise RuntimeError(
            "Thiếu thư viện AI MusicGen (`torch` / `transformers`). "
            "Hãy chạy trên EC2 Spot (đã cài sẵn) hoặc chạy: "
            ".venv/bin/pip install torch transformers scipy"
        ) from exc

    if torch.cuda.is_available():
        device = "cuda"
        dtype = torch.float16
    elif hasattr(torch.backends, "mps") and torch.backends.mps.is_available():
        device = "mps"
        dtype = torch.float32
    else:
        device = "cpu"
        dtype = torch.float32
        cpu_threads = max(1, os.cpu_count() or 4)
        torch.set_num_threads(cpu_threads)

    print(
        f"[music-studio] Loading {model_id} on {device} (dtype={dtype})...",
        flush=True,
    )
    processor = AutoProcessor.from_pretrained(model_id)
    model = MusicgenForConditionalGeneration.from_pretrained(
        model_id, torch_dtype=dtype
    )
    model = model.to(device)
    model.eval()
    return torch, processor, model, device


def generate_section(
    torch,
    processor,
    model,
    device: str,
    prompt: str,
    section_sec: int,
    seed: int,
) -> tuple[np.ndarray, int]:
    """Generate a single stereo float32 clip of shape (2, samples)."""
    torch.manual_seed(seed)
    if device == "cuda":
        torch.cuda.manual_seed_all(seed)

    # MusicGen EnCodec frame rate is 50 tokens/sec
    max_new_tokens = max(250, min(1500, int(section_sec * 50)))
    inputs = processor(text=[prompt], padding=True, return_tensors="pt")
    inputs = {k: v.to(device) for k, v in inputs.items()}

    with torch.inference_mode():
        audio_values = model.generate(
            **inputs,
            do_sample=True,
            guidance_scale=3.8,
            max_new_tokens=max_new_tokens,
            top_k=250,
            temperature=0.95,
        )

    arr = audio_values.detach().to(torch.float32).cpu().numpy()
    if arr.ndim == 3:
        arr = arr[0]
    if arr.ndim == 1:
        arr = np.stack([arr, arr], axis=0)
    elif arr.shape[0] == 1:
        arr = np.concatenate([arr, arr], axis=0)
    elif arr.shape[0] > 2:
        arr = arr[:2]

    sr = int(model.config.audio_encoder.sampling_rate)
    # Trim tiny edge artifacts (0.25s start/end)
    trim = min(int(sr * 0.25), arr.shape[1] // 10)
    if trim > 0 and arr.shape[1] > trim * 3:
        arr = arr[:, trim:-trim]

    return arr.astype(np.float32), sr


def normalize_rms(clip: np.ndarray, target_rms: float) -> np.ndarray:
    rms = float(np.sqrt(np.mean(clip * clip) + 1e-10))
    gain = min(4.0, target_rms / rms)
    return np.clip(clip * gain, -0.98, 0.98).astype(np.float32)


def crossfade_concat(
    clips: list[np.ndarray], crossfade_samples: int
) -> np.ndarray:
    """Concatenate stereo (2, N) clips with equal-power sine/cosine crossfades."""
    if not clips:
        return np.zeros((2, 0), dtype=np.float32)
    out = clips[0].copy()
    for nxt in clips[1:]:
        xf = min(crossfade_samples, out.shape[1] // 3, nxt.shape[1] // 3)
        if xf <= 0:
            out = np.concatenate([out, nxt], axis=1)
            continue
        t = np.linspace(0.0, np.pi * 0.5, xf, dtype=np.float32)
        fade_out = np.cos(t)[None, :]
        fade_in = np.sin(t)[None, :]
        blended = out[:, -xf:] * fade_out + nxt[:, :xf] * fade_in
        out = np.concatenate([out[:, :-xf], blended, nxt[:, xf:]], axis=1)
    return out


def arrange_full_track(
    verse: np.ndarray, chorus: np.ndarray, sr: int, duration_sec: int
) -> np.ndarray:
    """Arrange Verse (A) and Chorus (B) into an energetic C-Pop song arc."""
    verse_norm = normalize_rms(verse, 0.155)
    chorus_norm = normalize_rms(chorus, 0.185)

    target_samples = int(sr * duration_sec)
    crossfade_samples = int(sr * 2.2)
    pattern = [verse_norm, chorus_norm, verse_norm, chorus_norm]

    segments: list[np.ndarray] = []
    est_len = 0
    idx = 0
    while est_len < target_samples + crossfade_samples:
        seg = pattern[idx % len(pattern)]
        segments.append(seg)
        est_len += seg.shape[1] - (crossfade_samples if segments[:-1] else 0)
        idx += 1

    full = crossfade_concat(segments, crossfade_samples)
    if full.shape[1] > target_samples:
        full = full[:, :target_samples]

    # Smooth musical fade-in (1.2s) and fade-out (3.5s)
    fade_in = min(full.shape[1] // 4, int(sr * 1.2))
    fade_out = min(full.shape[1] // 3, int(sr * 3.5))
    if fade_in > 0:
        ramp = np.linspace(0.0, 1.0, fade_in, dtype=np.float32)[None, :]
        full[:, :fade_in] *= ramp
    if fade_out > 0:
        ramp = np.linspace(1.0, 0.0, fade_out, dtype=np.float32)[None, :]
        full[:, -fade_out:] *= ramp

    peak = float(np.max(np.abs(full))) + 1e-6
    if peak > 0.92:
        full *= 0.92 / peak
    return np.clip(full, -1.0, 1.0).astype(np.float32)


def write_mastered_audio(stereo: np.ndarray, sr: int, output_path: str) -> None:
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    interleaved = np.empty(stereo.shape[1] * 2, dtype=np.int16)
    interleaved[0::2] = (stereo[0] * 32767.0).astype(np.int16)
    interleaved[1::2] = (stereo[1] * 32767.0).astype(np.int16)

    if output_path.lower().endswith(".wav"):
        with wave.open(output_path, "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(interleaved.tobytes())
        return

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_wav = tmp.name

    try:
        with wave.open(tmp_wav, "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(interleaved.tobytes())

        ffmpeg_bin = os.environ.get("OMNIVIDEO_FFMPEG_PATH", "ffmpeg")
        master_filter = (
            "highpass=f=32,"
            "lowpass=f=17500,"
            "equalizer=f=95:t=q:w=1.2:g=1.4,"
            "equalizer=f=2800:t=q:w=1.4:g=2.2,"
            "acompressor=threshold=-16dB:ratio=2.4:attack=12:release=160:makeup=1.8,"
            "loudnorm=I=-14:TP=-1.5:LRA=10"
        )
        subprocess.run(
            [
                ffmpeg_bin,
                "-y",
                "-i",
                tmp_wav,
                "-af",
                master_filter,
                "-ar",
                "44100",
                "-ac",
                "2",
                "-codec:a",
                "libmp3lame",
                "-b:a",
                "256k",
                output_path,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    finally:
        if os.path.exists(tmp_wav):
            os.remove(tmp_wav)


def generate_track(
    preset_id: str,
    duration_sec: int,
    output_path: str,
    seed: int,
    model_id: str,
    section_sec: int,
) -> None:
    cfg = PRESETS.get(preset_id)
    if cfg is None:
        raise ValueError(
            f"Unknown preset '{preset_id}'. Available: {', '.join(PRESETS.keys())}"
        )

    torch, processor, model, device = load_musicgen(model_id)

    print(
        f"[music-studio] Composing Verse ({section_sec}s) for {preset_id}...",
        flush=True,
    )
    verse, sr = generate_section(
        torch, processor, model, device, str(cfg["verse"]), section_sec, seed
    )

    print(
        f"[music-studio] Composing Chorus ({section_sec}s) for {preset_id}...",
        flush=True,
    )
    chorus, _ = generate_section(
        torch,
        processor,
        model,
        device,
        str(cfg["chorus"]),
        section_sec,
        seed + 101,
    )

    full = arrange_full_track(verse, chorus, sr, duration_sec)
    write_mastered_audio(full, sr, output_path)
    print(
        f"[music-studio] Generated {output_path} ({duration_sec}s, preset={preset_id}, seed={seed}, model={model_id}, device={device})",
        flush=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--preset", required=True)
    parser.add_argument("--duration", type=int, default=180)
    parser.add_argument("--output", required=True)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--model", default=DEFAULT_MODEL)
    parser.add_argument("--section-sec", type=int, default=26)
    args = parser.parse_args()

    duration = max(30, min(360, args.duration))
    section_sec = max(12, min(28, args.section_sec))
    try:
        generate_track(
            args.preset,
            duration,
            args.output,
            args.seed,
            args.model,
            section_sec,
        )
    except Exception as exc:
        print(f"[music-studio] ERROR: {exc}", file=sys.stderr, flush=True)
        sys.exit(1)


if __name__ == "__main__":
    main()
