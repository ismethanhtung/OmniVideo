#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ZeroTTS Runner Script for OmniVideo
Invoked by src/lib/multilingual-audio/zerotts.ts to handle Vietnamese voice cloning & TTS synthesis.
Supports preset voices (maichi, baotrang, giahuy, hamy, huuduc, kimoanh, quangminh, tiendat)
and custom voice packs (.zip, .npz downloaded from zeroweight.ai).
"""

import argparse
import base64
import hashlib
import json
import math
import os
import re
import shutil
import struct
import sys
import threading
import time
import wave
from pathlib import Path

# Predefined preset voices in official ZeroTTS model
PRESET_VOICES = [
    {
        "id": "maichi",
        "name": "Mai Chi",
        "gender": "female",
        "region": "Bắc",
        "description": "Nữ miền Bắc - truyền cảm, tự nhiên, biểu cảm sâu sắc (Khuyên dùng)",
        "isPreset": True,
    },
]

VI_DIGITS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]
VI_UNITS = ["", "nghìn", "triệu", "tỷ", "nghìn tỷ", "triệu tỷ"]


def read_three_digits(num_str, is_first_group=False):
    """Read a 3-digit group in Vietnamese standard speech."""
    num_str = num_str.zfill(3)
    c, ch, d = int(num_str[0]), int(num_str[1]), int(num_str[2])
    res = []

    if c > 0 or not is_first_group:
        res.append(VI_DIGITS[c] + " trăm")

    if ch > 1:
        res.append(VI_DIGITS[ch] + " mươi")
    elif ch == 1:
        res.append("mười")
    elif ch == 0 and d > 0 and (c > 0 or not is_first_group):
        res.append("lẻ")

    if d == 1:
        if ch > 1:
            res.append("mốt")
        else:
            res.append("một")
    elif d == 4 and ch > 1:
        res.append("tư")
    elif d == 5:
        if ch > 0:
            res.append("lăm")
        else:
            res.append("năm")
    elif d > 0 or (c == 0 and ch == 0 and is_first_group):
        if not (d == 0 and (c > 0 or ch > 0)):
            res.append(VI_DIGITS[d])

    return " ".join([r for r in res if r])


def number_to_vietnamese_words(num):
    """Convert integer number to Vietnamese words."""
    try:
        num = int(num)
    except (ValueError, TypeError):
        return str(num)

    if num == 0:
        return "không"

    is_negative = num < 0
    num = abs(num)
    num_str = str(num)

    groups = []
    while num_str:
        groups.append(num_str[-3:])
        num_str = num_str[:-3]

    group_count = len(groups)
    words = []
    for i in range(group_count - 1, -1, -1):
        g_val = int(groups[i])
        if g_val == 0:
            continue
        g_words = read_three_digits(groups[i], is_first_group=(i == group_count - 1))
        unit = VI_UNITS[i % len(VI_UNITS)]
        if unit:
            words.append(f"{g_words} {unit}")
        else:
            words.append(g_words)

    result = " ".join(words).strip()
    return ("âm " + result) if is_negative else result


def normalize_vietnamese_text(text):
    """
    Fallback Vietnamese text normalization expanding dates, clock times, percentages, and numbers.
    If zerotts library is installed, it prioritizes zerotts.normalize_vi_text.
    """
    try:
        from zerotts import normalize_vi_text
        return normalize_vi_text(text)
    except Exception:
        pass

    normalized = text

    def replace_currency(match):
        num_str = match.group(1).replace(".", "").replace(",", "")
        words = number_to_vietnamese_words(num_str)
        return f"{words} đồng"

    normalized = re.sub(r"(\d+(?:[.,]\d+)*)\s*(?:đ|vnd|vnđ|đồng)", replace_currency, normalized, flags=re.IGNORECASE)

    def replace_date(match):
        prefix = match.group(1) or ""
        d, m, y = match.group(2), match.group(3), match.group(4)
        d_words = number_to_vietnamese_words(d)
        m_words = number_to_vietnamese_words(m)
        y_words = number_to_vietnamese_words(y)
        lead = "" if prefix.strip().lower() == "ngày" else "ngày "
        return f"{prefix}{lead}{d_words} tháng {m_words} năm {y_words}"

    normalized = re.sub(r"(ngày\s+)?\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})\b", replace_date, normalized, flags=re.IGNORECASE)

    def replace_time(match):
        h, m = match.group(1), match.group(2)
        h_words = number_to_vietnamese_words(h)
        if m:
            m_words = number_to_vietnamese_words(m)
            return f"{h_words} giờ {m_words} phút"
        return f"{h_words} giờ"

    normalized = re.sub(r"\b(\d{1,2})h(\d{1,2})?\b", replace_time, normalized, flags=re.IGNORECASE)

    def replace_percent(match):
        num_str = match.group(1).replace(",", ".")
        if "." in num_str:
            parts = num_str.split(".")
            int_part = number_to_vietnamese_words(parts[0])
            dec_part = " ".join([VI_DIGITS[int(d)] for d in parts[1] if d.isdigit()])
            return f"{int_part} phẩy {dec_part} phần trăm"
        words = number_to_vietnamese_words(num_str)
        return f"{words} phần trăm"

    normalized = re.sub(r"(\d+(?:[.,]\d+)?)\s*%", replace_percent, normalized)

    def replace_standard_numbers(match):
        num_str = match.group(0).replace(".", "").replace(",", "")
        return number_to_vietnamese_words(num_str)

    normalized = re.sub(r"\b\d{1,3}(?:[.,]\d{3})+\b", replace_standard_numbers, normalized)

    def replace_standalone_num(match):
        return number_to_vietnamese_words(match.group(0))

    normalized = re.sub(r"\b\d+\b", replace_standalone_num, normalized)

    return normalized


def check_environment():
    """Check Python environment and ZeroTTS readiness."""
    status = {
        "pythonVersion": sys.version,
        "zerottsInstalled": False,
        "zerottsVersion": None,
        "onnxruntimeInstalled": False,
        "soundfileInstalled": False,
        "presetVoices": PRESET_VOICES,
    }

    try:
        import zerotts
        status["zerottsInstalled"] = True
        status["zerottsVersion"] = getattr(zerotts, "__version__", "unknown")
    except ImportError:
        pass

    try:
        import onnxruntime
        status["onnxruntimeInstalled"] = True
    except ImportError:
        pass

    try:
        import soundfile
        status["soundfileInstalled"] = True
    except ImportError:
        pass

    return status


def resolve_ffmpeg_binary():
    """Locate a working ffmpeg executable regardless of current working directory."""
    repo_root = Path(__file__).resolve().parents[3]
    remotion_dir = repo_root / "animated-shorts" / "node_modules" / "@remotion" / "compositor-darwin-arm64"
    candidates = [
        (os.environ.get("FFMPEG_PATH", ""), None),
        (str(repo_root / "node_modules" / "ffmpeg-static" / "ffmpeg"), None),
        (os.path.join(os.getcwd(), "node_modules", "ffmpeg-static", "ffmpeg"), None),
        (shutil.which("ffmpeg") or "", None),
        (str(remotion_dir / "ffmpeg"), str(remotion_dir)),
    ]
    for bin_path, dyld_dir in candidates:
        if bin_path and os.path.isfile(bin_path) and os.access(bin_path, os.X_OK):
            return bin_path, dyld_dir
    return None, None


def apply_audio_speed(input_path, output_path, speed):
    """
    Apply pitch-preserving audio speed adjustment using FFmpeg atempo filter.
    Preserves audio quality and pitch while scaling speaking speed accurately.
    """
    if abs(speed - 1.0) < 0.01:
        if os.path.abspath(input_path) != os.path.abspath(output_path):
            shutil.copy2(input_path, output_path)
        return

    import subprocess

    ffmpeg_bin, dyld_dir = resolve_ffmpeg_binary()

    if not ffmpeg_bin:
        raise RuntimeError(
            "FFmpeg binary not found for pitch-preserving speed scaling (checked FFMPEG_PATH, node_modules/ffmpeg-static, PATH, and @remotion/compositor)."
        )

    # Build chained atempo filter (atempo accepts values in [0.5, 2.0])
    filters = []
    current = float(speed)
    while current > 2.0:
        filters.append("atempo=2.0")
        current /= 2.0
    while current < 0.5:
        filters.append("atempo=0.5")
        current /= 0.5
    filters.append(f"atempo={current:.4f}")
    filter_str = ",".join(filters)

    env = os.environ.copy()
    if dyld_dir:
        existing_dyld = env.get("DYLD_LIBRARY_PATH", "")
        env["DYLD_LIBRARY_PATH"] = f"{dyld_dir}:{existing_dyld}" if existing_dyld else dyld_dir

    cmd = [
        ffmpeg_bin,
        "-y",
        "-i", input_path,
        "-filter:a", filter_str,
        "-vn",
        output_path,
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env=env, check=True)


# ── Local model directory materialization ────────────────────────────────────
#
# ONNX Runtime 1.22+ validates external-data tensors and refuses graphs whose
# data file resolves outside the model file's own directory:
#
#   External data path escapes model directory.
#   External data path: "moss_audio_tokenizer_decode_shared.data"
#   resolved path: ".../hub/blobs/02/021d..." allowed directory: ".../hub/blobs/6a"
#
# The Hugging Face cache stores every file as a symlink into `blobs/`:
#
#   snapshots/<rev>/onnx/codec/moss_audio_tokenizer_decode_full.onnx -> ../../../blobs/0f/...
#   snapshots/<rev>/onnx/codec/moss_audio_tokenizer_decode_shared.data -> ../../../blobs/e6/...
#   blobs/0f/... -> ../../blobs/6a/6a10...        (blobs are symlinked once more)
#   blobs/e6/... -> ../../blobs/02/021d...
#
# Once both symlinks are canonicalized they live in *different* blob folders, so
# the codec graph is rejected even though it was published correctly. Feeding
# ORT a real directory (files hardlinked, so no extra disk usage) removes the
# symlink indirection and the published layout validates again.


def get_model_cache_root() -> Path:
    """Directory that stores materialized (symlink-free) model copies."""
    override = os.environ.get("ZEROTTS_MODEL_CACHE_DIR") or os.environ.get("OMNIVIDEO_MODEL_CACHE_DIR")
    if override:
        return Path(override).expanduser().resolve()
    xdg_cache = os.environ.get("XDG_CACHE_HOME")
    base = Path(xdg_cache).expanduser() if xdg_cache else Path.home() / ".cache"
    return (base / "omnivideo" / "zerotts-models").resolve()


def find_symlinked_entries(directory, limit=1):
    """Return up to `limit` paths inside `directory` that are symlinks (files or dirs)."""
    directory = Path(directory)
    found = []
    for root, dirnames, filenames in os.walk(directory):
        for name in filenames:
            candidate = os.path.join(root, name)
            if os.path.islink(candidate):
                found.append(candidate)
                if len(found) >= limit:
                    return found
        for name in list(dirnames):
            candidate = os.path.join(root, name)
            if os.path.islink(candidate):
                found.append(candidate)
                if len(found) >= limit:
                    return found
                dirnames.remove(name)
    return found


def _iter_model_files(source: Path):
    """Yield (relative_path, absolute_path) for every file in `source`.

    Symlinked directories are followed (cycle-guarded) so a hand-made model dir
    that links e.g. ``voices/`` elsewhere is materialized in full instead of
    silently losing that subtree.
    """
    source = Path(source)
    visited_dirs = set()
    stack = [(str(source), "")]
    while stack:
        current, rel_current = stack.pop()
        real_current = os.path.realpath(current)
        if real_current in visited_dirs:
            continue
        visited_dirs.add(real_current)
        try:
            entries = list(os.scandir(current))
        except OSError:
            continue
        for entry in entries:
            rel_path = os.path.normpath(os.path.join(rel_current, entry.name))
            try:
                if entry.is_dir(follow_symlinks=True):
                    stack.append((entry.path, rel_path))
                elif entry.is_file(follow_symlinks=True):
                    yield rel_path, entry.path
            except OSError:
                continue  # broken symlink


def _link_or_copy(src: str, dst: str) -> None:
    """Hardlink `src` to `dst` (same inode, no extra disk); copy when that fails."""
    real_src = os.path.realpath(src)
    tmp = f"{dst}.tmp{os.getpid()}"
    if os.path.exists(tmp):
        os.remove(tmp)
    try:
        os.link(real_src, tmp)
    except OSError:
        shutil.copy2(real_src, tmp)
    os.replace(tmp, dst)


def materialize_model_dir(source, target=None):
    """Copy `source` into a symlink-free directory and return that directory.

    Existing symlinks are replaced by hardlinks to the file they point at, so a
    Hugging Face cache snapshot costs no extra disk space. The operation is
    idempotent: a `.omnivideo-model.json` marker records which snapshot was
    materialized and reuses the target while it is complete.
    """
    source = Path(source).expanduser().resolve()
    if not source.is_dir():
        raise FileNotFoundError(f"Model directory not found: {source}")

    if target is None:
        safe_name = re.sub(r"[^A-Za-z0-9._-]+", "_", source.name or "model")
        digest = hashlib.sha256(str(source).encode("utf-8")).hexdigest()[:12]
        target = get_model_cache_root() / f"{safe_name}-{digest}"
    target = Path(target).expanduser()
    target.mkdir(parents=True, exist_ok=True)

    files = list(_iter_model_files(source))
    rel_files = [rel for rel, _ in files]
    marker = target / ".omnivideo-model.json"

    if marker.is_file():
        try:
            marker_data = json.loads(marker.read_text(encoding="utf-8"))
            complete = (
                marker_data.get("source") == str(source)
                and marker_data.get("files") == rel_files
                and all((target / rel).is_file() for rel in rel_files)
            )
            if complete:
                return target
        except (OSError, ValueError):
            pass  # corrupt/stale marker → rebuild below

    for rel_path, src_path in files:
        dst_path = target / rel_path
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        try:
            up_to_date = (
                dst_path.is_file()
                and dst_path.stat().st_size == os.path.getsize(os.path.realpath(src_path))
            )
        except OSError:
            up_to_date = False
        if not up_to_date:
            _link_or_copy(src_path, dst_path)

    marker.write_text(
        json.dumps({"source": str(source), "files": rel_files}, indent=2),
        encoding="utf-8",
    )
    return target


def resolve_local_model_dir(model_id="zeroweight-ai/ZeroTTS", revision=None):
    """Resolve `model_id` (HF repo id or local dir) to a directory safe for ONNX Runtime.

    A directory without symlinks is returned untouched. A Hugging Face snapshot
    (or any symlinked model dir) is materialized into the local model cache.
    """
    candidate = Path(str(model_id)).expanduser()
    if candidate.is_dir():
        source = candidate.resolve()
    else:
        import zerotts.hub as zerotts_hub
        source = None
        if model_id == "zeroweight-ai/ZeroTTS" and revision is None:
            # Reuse the installed snapshot without a network check on each CLI run.
            try:
                cached = zerotts_hub.resolve_model_dir(model_id, local_files_only=True)
                zerotts_hub.load_config(cached)
                source = Path(cached).resolve()
            except (OSError, ValueError, ImportError):
                local = Path(__file__).resolve().parents[3] / ".vendor" / "vieneu"
                if (local / "zero.ready").is_file():
                    zerotts_hub.load_config(local / "zero")
                    source = local / "zero"
        if source is None:
            source = Path(zerotts_hub.resolve_model_dir(str(model_id), revision=revision)).resolve()

    if not find_symlinked_entries(source):
        return source
    return materialize_model_dir(source)


_GLOBAL_TTS_INSTANCE = None
_GLOBAL_TTS_MODEL_DIR = None


def get_or_create_tts(model_id="zeroweight-ai/ZeroTTS"):
    global _GLOBAL_TTS_INSTANCE, _GLOBAL_TTS_MODEL_DIR
    if _GLOBAL_TTS_INSTANCE is not None:
        return _GLOBAL_TTS_INSTANCE

    import tempfile
    import zerotts.voices
    zerotts.voices.USER_VOICES_DIR = Path(tempfile.gettempdir()) / "zerotts_voices"
    os.makedirs(zerotts.voices.USER_VOICES_DIR, exist_ok=True)

    from zerotts import ZeroTTS
    import onnxruntime as ort
    from unittest.mock import patch

    threads = min(2, os.cpu_count() or 1)
    _GLOBAL_TTS_MODEL_DIR = resolve_local_model_dir(model_id)
    # ZeroTTS 0.1.2 creates separate ORT pools for each graph, including
    # the decoder. Sleeping between calls avoids idle pools competing on M1.
    original_options = ort.SessionOptions

    def quiet_options():
        options = original_options()
        options.add_session_config_entry("session.intra_op.allow_spinning", "0")
        return options

    # The dedicated runner loads one model before serving requests.
    with patch.object(ort, "SessionOptions", quiet_options):
        _GLOBAL_TTS_INSTANCE = ZeroTTS.from_pretrained(
            str(_GLOBAL_TTS_MODEL_DIR),
            intra_op_num_threads=threads,
            warmup=False,
        )
    return _GLOBAL_TTS_INSTANCE


def calculate_word_timestamps(segments, chunk_samples, sample_rate=48000, speed=1.0, gap=0.2):
    """
    Calculate precise per-word start and end timestamps based on:
    1. Exact synthesized audio lengths for each chunk.
    2. Speed scaling factor.
    3. Inter-chunk sentence silence gaps.
    4. Syllable/character length weighting and punctuation pauses within each chunk.
    """
    if not segments or not chunk_samples or sample_rate <= 0:
        return []

    word_timestamps = []
    effective_speed = max(0.2, float(speed))
    current_time = 0.0

    for i, seg in enumerate(segments):
        samples = chunk_samples[i] if i < len(chunk_samples) else 0
        raw_duration = float(samples) / float(sample_rate)
        seg_duration = max(0.05, raw_duration / effective_speed)
        seg_start = current_time
        seg_end = current_time + seg_duration

        words = [w for w in seg.split() if w.strip()]
        if words:
            # Calculate weights for words based on length and punctuation
            weights = []
            for w in words:
                clean_w = re.sub(r"[^\w\s]", "", w)
                w_len = max(1, len(clean_w))
                weight = w_len ** 0.85
                if re.search(r"[,;:\-—]", w):
                    weight += 2.2  # comma pause
                elif re.search(r"[.!?…]$", w):
                    weight += 3.0  # clause/sentence pause
                weights.append(weight)

            total_weight = sum(weights) or 1.0
            word_time_cursor = seg_start

            for j, w in enumerate(words):
                w_weight = weights[j]
                w_duration = (w_weight / total_weight) * seg_duration
                w_start = word_time_cursor
                w_end = word_time_cursor + w_duration

                word_timestamps.append({
                    "word": w,
                    "start": round(w_start, 3),
                    "end": round(w_end, 3),
                })
                word_time_cursor += w_duration

        current_time = seg_end
        if i < len(segments) - 1:
            current_time += (gap / effective_speed)

    return word_timestamps


def synthesize_speech(
    text,
    voice="maichi",
    output_path=None,
    model_id="zeroweight-ai/ZeroTTS",
    speed=1.0,
    normalize_vi=True,
    temperature=0.8,
    top_p=0.95,
    cfg_scale=1.0,
    audio_repetition_penalty=1.2,
    seed=42,
    sentence_silence=0.2,
):
    """
    Synthesize Vietnamese speech using ZeroTTS neural model.
    Supports preset voices and custom voice packs (.zip, .npz from zeroweight.ai).
    Applies pitch-preserving speed adjustment and deterministic seed.
    """
    start_time = time.time()

    if not text or not text.strip():
        raise ValueError("Text cannot be empty.")

    processed_text = text.strip()
    if normalize_vi:
        processed_text = normalize_vietnamese_text(processed_text)

    if not output_path:
        output_path = f"/tmp/zerotts_{int(time.time() * 1000)}.wav"

    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    raw_output_path = f"{output_path}.raw.wav"

    try:
        from zerotts import ZeroTTS
        from zerotts.chunking import chunk_text, normalize_punctuation, clean_segment_punctuation
        from zerotts.audio import concat_with_silence
        import numpy as np
    except ImportError as ie:
        raise RuntimeError(
            f"ZeroTTS package is not installed in current Python environment ({sys.executable}). "
            "Please run `pip install zerotts onnxruntime soundfile` to install."
        ) from ie

    # Set random seed for deterministic & consistent voice synthesis
    if seed is not None and seed >= 0:
        np.random.seed(int(seed))

    tts = get_or_create_tts(model_id)
    actual_voice = voice
    is_custom_voice = False

    # Check if voice is a file path
    if isinstance(voice, str) and (os.path.isfile(voice) or os.path.isdir(voice)):
        voice_lower = voice.lower()
        if voice_lower.endswith((".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac")):
            raise ValueError(
                "ZeroTTS mã nguồn mở sử dụng Voice Pack (.zip hoặc .npz) chứa voice embeddings từ zeroweight.ai. "
                "Do mô hình mở chưa tích hợp PerceiverIO audio encoder cục bộ, bạn hãy vào https://zeroweight.ai "
                "-> mở Thư viện giọng -> Bấm nút 'Tải về' (file .zip) và tải file .zip đó lên đây để nhân bản giọng đọc."
            )
        elif voice_lower.endswith(".zip") or os.path.isdir(voice):
            is_custom_voice = True
            installed = tts.add_voices(voice)
            if installed:
                actual_voice = installed[0]
            else:
                raise ValueError(f"Không tìm thấy voice pack hợp lệ trong file {voice}. Yêu cầu file zip chứa voice.npz.")
        elif voice_lower.endswith(".npz"):
            is_custom_voice = True
            npz_data = np.load(voice)
            emb = np.asarray(npz_data["voice_emb"], dtype=np.float32)
            if emb.ndim == 2:
                emb = emb[None, :, :]
            actual_voice = emb

    # Resolve a pack once, rather than reopening voice.npz for every sentence.
    if isinstance(actual_voice, str):
        actual_voice = tts.resolve_voice(actual_voice)
    effective_cfg = max(0.5, float(cfg_scale))

    # Intelligent chunking for long-form synthesis:
    # Autoregressive attention over unbroken 40+ second texts leads to KV cache explosion
    # and runaway generation times (e.g. 224s). Chunking by sentences drops latency to ~25s (7-9x faster).
    punct_normalized = normalize_punctuation(processed_text)
    raw_segments = chunk_text(punct_normalized, max_chunk_sec=12.0)
    cleaned_segments = [clean_segment_punctuation(s) for s in raw_segments]
    segments = [s for s in cleaned_segments if s.strip()]
    if not segments:
        segments = [processed_text]

    sampling_kwargs = {
        "voice": actual_voice,
        "cfg_scale": effective_cfg,
        "text_temperature": 1.0,
        "text_topk": 50,
        "audio_temperature": float(temperature),
        "audio_topk": 25,
        "audio_topp": float(top_p),
        "audio_repetition_penalty": float(audio_repetition_penalty),
    }

    sample_rate = getattr(tts, "sample_rate", 48000)
    gap = max(0.05, float(sentence_silence) if sentence_silence is not None else 0.2)

    if len(segments) <= 1:
        audio = tts.synthesize(segments[0], **sampling_kwargs)
        chunk_samples = [audio.shape[-1] if hasattr(audio, "shape") else len(audio)]
    else:
        chunks = []
        chunk_samples = []
        for seg in segments:
            c_audio = tts.synthesize(seg, **sampling_kwargs)
            chunks.append(c_audio)
            chunk_samples.append(c_audio.shape[-1] if hasattr(c_audio, "shape") else len(c_audio))
        audio = concat_with_silence(chunks, gap, sample_rate)

    word_timestamps = calculate_word_timestamps(
        segments=segments,
        chunk_samples=chunk_samples,
        sample_rate=sample_rate,
        speed=speed,
        gap=gap,
    )

    tts.save_audio(audio, raw_output_path)

    # Apply pitch-preserving speed factor
    if abs(speed - 1.0) >= 0.01:
        apply_audio_speed(raw_output_path, output_path, speed)
        if os.path.exists(raw_output_path):
            os.remove(raw_output_path)
    else:
        if os.path.exists(output_path):
            os.remove(output_path)
        os.rename(raw_output_path, output_path)

    sample_rate = getattr(tts, "sample_rate", 48000)
    duration_ms = 0
    with wave.open(output_path, "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        duration_ms = int((frames / float(rate)) * 1000)

    elapsed_ms = int((time.time() - start_time) * 1000)
    byte_length = os.path.getsize(output_path) if os.path.exists(output_path) else 0

    with open(output_path, "rb") as f:
        audio_bytes = f.read()
        audio_base64 = base64.b64encode(audio_bytes).decode("utf-8")

    return {
        "ok": True,
        "data": {
            "audioBase64": audio_base64,
            "mimeType": "audio/wav",
            "extension": "wav",
            "byteLength": byte_length,
            "durationMs": duration_ms,
            "sampleRate": sample_rate,
            "generationDurationMs": elapsed_ms,
            "text": text,
            "normalizedText": processed_text,
            "voice": str(voice),
            "speed": speed,
            "seed": seed,
            "cfgScale": effective_cfg,
            "modelId": model_id,
            "segmentCount": len(segments),
            "wordTimestamps": word_timestamps,
            "isRealInference": True,
        },
    }


def synthesize_shots_batch(
    shots_json_path,
    output_wav_path,
    timing_output_path,
    voice="maichi",
    voice_label=None,
    model_id="zeroweight-ai/ZeroTTS",
    speed=1.2,
    normalize_vi=True,
    temperature=0.8,
    top_p=0.95,
    cfg_scale=1.0,
    audio_repetition_penalty=1.2,
    seed=42,
    sentence_silence=0.2,
):
    """
    Batch-synthesize an entire episode's shots.json in ONE Python process (zero port 50123 needed!)
    using 100% the EXACT SAME neural synthesis, chunking, concat_with_silence, save_audio, and
    pitch-preserving FFmpeg atempo speed pipeline as /zerotts-voice-lab!
    """
    start_time = time.time()
    shots = json.loads(Path(shots_json_path).read_text(encoding="utf-8"))
    if not isinstance(shots, list) or len(shots) == 0:
        raise ValueError("shots_json_path must contain a non-empty JSON array of shots.")

    from zerotts.chunking import chunk_text, normalize_punctuation, clean_segment_punctuation
    from zerotts.audio import concat_with_silence
    import numpy as np

    if seed is not None and int(seed) >= 0:
        np.random.seed(int(seed))

    tts = get_or_create_tts(model_id)
    actual_voice = voice

    if isinstance(voice, str) and (os.path.isfile(voice) or os.path.isdir(voice)):
        voice_lower = voice.lower()
        if voice_lower.endswith(".zip") or os.path.isdir(voice):
            installed = tts.add_voices(voice)
            if installed:
                actual_voice = installed[0]
            else:
                raise ValueError(f"Không tìm thấy voice pack hợp lệ trong file {voice}.")
        elif voice_lower.endswith(".npz"):
            npz_data = np.load(voice)
            emb = np.asarray(npz_data["voice_emb"], dtype=np.float32)
            if emb.ndim == 2:
                emb = emb[None, :, :]
            actual_voice = emb

    # Resolve a pack once, rather than reopening voice.npz for every sentence.
    if isinstance(actual_voice, str):
        actual_voice = tts.resolve_voice(actual_voice)
    effective_cfg = max(0.5, float(cfg_scale))
    sampling_kwargs = {
        "voice": actual_voice,
        "cfg_scale": effective_cfg,
        "text_temperature": 1.0,
        "text_topk": 50,
        "audio_temperature": float(temperature),
        "audio_topk": 25,
        "audio_topp": float(top_p),
        "audio_repetition_penalty": float(audio_repetition_penalty),
    }

    sample_rate = getattr(tts, "sample_rate", 48000)
    gap = max(0.05, float(sentence_silence) if sentence_silence is not None else 0.2)
    gap_samples = int(round(gap * sample_rate))

    shot_audios = []
    raw_shot_spans = []
    raw_cursor_samples = 0

    for idx, item in enumerate(shots):
        shot_id = str(item.get("id") or f"s{idx + 1:02d}")
        display_text = str(item.get("text") or "").strip()
        speak_raw = str(item.get("say") or display_text).replace("_", " ").strip()
        processed = normalize_vietnamese_text(speak_raw) if normalize_vi else speak_raw

        # Reset seed offset deterministically from base seed=42 per shot or keep continuous Voice Lab stream:
        # In /zerotts-voice-lab, np.random.seed(42) is set once at start of synthesis and flows continuously across sentences!
        punct_norm = normalize_punctuation(processed)
        raw_segs = chunk_text(punct_norm, max_chunk_sec=12.0)
        segs = [clean_segment_punctuation(s) for s in raw_segs if clean_segment_punctuation(s).strip()]
        if not segs:
            segs = [processed]

        if len(segs) == 1:
            s_audio = tts.synthesize(segs[0], **sampling_kwargs)
        else:
            sub_chunks = [tts.synthesize(seg, **sampling_kwargs) for seg in segs]
            s_audio = concat_with_silence(sub_chunks, gap, sample_rate)

        n_samples = int(s_audio.shape[-1] if hasattr(s_audio, "shape") else len(s_audio))
        shot_audios.append(s_audio)
        raw_shot_spans.append({
            "id": shot_id,
            "text": display_text,
            "start_samples": raw_cursor_samples,
            "end_samples": raw_cursor_samples + n_samples,
        })
        raw_cursor_samples += n_samples
        if idx < len(shots) - 1:
            raw_cursor_samples += gap_samples

    full_audio = shot_audios[0] if len(shot_audios) == 1 else concat_with_silence(shot_audios, gap, sample_rate)

    os.makedirs(os.path.dirname(os.path.abspath(output_wav_path)), exist_ok=True)
    raw_output_path = f"{output_wav_path}.raw.wav"
    tts.save_audio(full_audio, raw_output_path)

    if abs(float(speed) - 1.0) >= 0.01:
        apply_audio_speed(raw_output_path, output_wav_path, float(speed))
        if os.path.exists(raw_output_path):
            os.remove(raw_output_path)
    else:
        if os.path.exists(output_wav_path):
            os.remove(output_wav_path)
        os.rename(raw_output_path, output_wav_path)

    with wave.open(output_wav_path, "rb") as wf:
        final_frames = wf.getnframes()
        final_rate = wf.getframerate()
    final_total_sec = float(final_frames) / float(final_rate)
    raw_total_sec = max(0.001, float(raw_cursor_samples) / float(sample_rate))
    time_scale = final_total_sec / raw_total_sec

    timing_shots = []
    for sp in raw_shot_spans:
        s_start = sp["start_samples"] / float(sample_rate) * time_scale
        s_end = sp["end_samples"] / float(sample_rate) * time_scale
        s_dur = max(0.05, s_end - s_start)
        words = [w for w in sp["text"].split() if w.strip()]
        word_entries = []
        if words:
            weights = []
            for w in words:
                clean_w = re.sub(r"[^\w\s]", "", w)
                weight = max(1, len(clean_w)) ** 0.85
                if re.search(r"[,;:\-—]", w):
                    weight += 2.2
                elif re.search(r"[.!?…]$", w):
                    weight += 3.0
                weights.append(weight)
            tot_w = sum(weights) or 1.0
            cur = s_start
            for j, w in enumerate(words):
                wd = (weights[j] / tot_w) * s_dur
                we = s_end if j == len(words) - 1 else cur + wd
                word_entries.append({
                    "w": w,
                    "start": round(cur, 3),
                    "end": round(max(cur + 0.04, we), 3),
                })
                cur = we
        timing_shots.append({
            "id": sp["id"],
            "start": round(s_start, 3),
            "end": round(s_end, 3),
            "words": word_entries,
        })

    timing_payload = {
        "voice": voice_label or f"zerotts:{os.path.basename(str(voice))}",
        "voicePath": str(voice),
        "speed": float(speed),
        "seed": int(seed) if seed is not None else 42,
        "cfgScale": effective_cfg,
        "sentenceSilence": gap,
        "normalizeVi": bool(normalize_vi),
        "modelId": model_id,
        "total": round(final_total_sec, 3),
        "shots": timing_shots,
    }
    os.makedirs(os.path.dirname(os.path.abspath(timing_output_path)), exist_ok=True)
    Path(timing_output_path).write_text(json.dumps(timing_payload, ensure_ascii=False, indent=1), encoding="utf-8")

    elapsed_ms = int((time.time() - start_time) * 1000)
    return {
        "ok": True,
        "data": {
            "outputWavPath": output_wav_path,
            "timingOutputPath": timing_output_path,
            "durationSec": round(final_total_sec, 3),
            "sampleRate": final_rate,
            "shotCount": len(timing_shots),
            "generationDurationMs": elapsed_ms,
            "voice": str(voice),
            "speed": float(speed),
            "seed": int(seed) if seed is not None else 42,
            "cfgScale": effective_cfg,
            "sentenceSilence": gap,
        },
    }


def run_daemon_server(port=50123, model_id="zeroweight-ai/ZeroTTS", idle_timeout_sec=900):
    """
    Run an in-memory resident HTTP server for ZeroTTS.
    Keeps model weights warm in RAM for sub-second synthesis response times.
    Automatically terminates after `idle_timeout_sec` of inactivity (default 15m)
    to protect MacBook Air M1 unified RAM and thermals.
    """
    from http.server import HTTPServer, BaseHTTPRequestHandler

    print(f"[ZeroTTS Daemon] Pre-loading model '{model_id}' into RAM...")
    get_or_create_tts(model_id)
    print(f"[ZeroTTS Daemon] Model loaded successfully. Starting server on 127.0.0.1:{port} (idle timeout: {idle_timeout_sec}s)...")

    last_active = [time.time()]
    is_running = [True]

    class ZeroTtsHandler(BaseHTTPRequestHandler):
        def log_message(self, format, *args):
            # Suppress default request logging to keep output clean
            pass

        def do_GET(self):
            last_active[0] = time.time()
            if self.path == "/health":
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "ok": True,
                    "status": "ready",
                    "loaded": True,
                    "idleSeconds": int(time.time() - last_active[0]),
                    "idleTimeout": idle_timeout_sec,
                }).encode("utf-8"))
            elif self.path == "/shutdown":
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"ok": True, "status": "shutting_down"}).encode("utf-8"))
                is_running[0] = False
                threading.Thread(target=server.shutdown).start()
            else:
                self.send_response(404)
                self.end_headers()

        def do_POST(self):
            last_active[0] = time.time()
            if self.path == "/synthesize":
                try:
                    content_length = int(self.headers.get("Content-Length", 0))
                    body = self.rfile.read(content_length).decode("utf-8")
                    payload = json.loads(body) if body else {}

                    res = synthesize_speech(
                        text=payload.get("text", ""),
                        voice=payload.get("voice", "maichi"),
                        output_path=payload.get("output", None),
                        model_id=payload.get("modelId", model_id),
                        speed=float(payload.get("speed", 1.0)),
                        normalize_vi=payload.get("normalizeVi", True),
                        temperature=float(payload.get("temperature", 0.8)),
                        top_p=float(payload.get("topP", 0.95)),
                        cfg_scale=float(payload.get("cfgScale", 1.0)),
                        audio_repetition_penalty=float(payload.get("audioRepetitionPenalty", 1.2)),
                        seed=payload.get("seed", 42),
                        sentence_silence=float(payload.get("sentenceSilence", 0.2)),
                    )

                    self.send_response(200)
                    self.send_header("Content-Type", "application/json")
                    self.end_headers()
                    self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
                except Exception as e:
                    self.send_response(500)
                    self.send_header("Content-Type", "application/json")
                    self.end_headers()
                    self.wfile.write(json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False).encode("utf-8"))
            elif self.path == "/shutdown":
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"ok": True, "status": "shutting_down"}).encode("utf-8"))
                is_running[0] = False
                threading.Thread(target=server.shutdown).start()
            else:
                self.send_response(404)
                self.end_headers()

    server = HTTPServer(("127.0.0.1", port), ZeroTtsHandler)

    def idle_watchdog():
        while is_running[0]:
            time.sleep(15)
            if idle_timeout_sec > 0 and (time.time() - last_active[0]) > idle_timeout_sec:
                print(f"[ZeroTTS Daemon] Idle timeout of {idle_timeout_sec}s reached without requests. Shutting down cleanly to release RAM...")
                is_running[0] = False
                server.shutdown()
                break

    watchdog_thread = threading.Thread(target=idle_watchdog, daemon=True)
    watchdog_thread.start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
        print("[ZeroTTS Daemon] Server stopped.")


def main():
    parser = argparse.ArgumentParser(description="ZeroTTS Runner for OmniVideo")
    parser.add_argument("--action", choices=["synthesize", "synthesize-shots", "list-voices", "check-env", "normalize-text", "server"], default="synthesize")
    parser.add_argument("--text", type=str, default="")
    parser.add_argument("--shots-json", type=str, default=None)
    parser.add_argument("--timing-output", type=str, default=None)
    parser.add_argument("--voice-label", type=str, default=None)
    parser.add_argument("--voice", type=str, default="maichi")
    parser.add_argument("--output", type=str, default=None)
    parser.add_argument("--model-id", type=str, default="zeroweight-ai/ZeroTTS")
    parser.add_argument("--speed", type=float, default=1.0)
    parser.add_argument("--normalize-vi", action="store_true", default=True)
    parser.add_argument("--no-normalize-vi", dest="normalize_vi", action="store_false")
    parser.add_argument("--temperature", type=float, default=0.8)
    parser.add_argument("--top-p", type=float, default=0.95)
    parser.add_argument("--cfg-scale", type=float, default=1.0)
    parser.add_argument("--audio-repetition-penalty", type=float, default=1.2)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--sentence-silence", type=float, default=0.2)
    parser.add_argument("--port", type=int, default=50123)
    parser.add_argument("--idle-timeout", type=int, default=900)

    args = parser.parse_args()

    try:
        if args.action == "server":
            run_daemon_server(port=args.port, model_id=args.model_id, idle_timeout_sec=args.idle_timeout)
            return

        if args.action == "check-env":
            result = {"ok": True, "data": check_environment()}
            print(json.dumps(result, ensure_ascii=False))
            return

        if args.action == "list-voices":
            result = {"ok": True, "data": PRESET_VOICES}
            print(json.dumps(result, ensure_ascii=False))
            return

        if args.action == "normalize-text":
            normalized = normalize_vietnamese_text(args.text)
            result = {"ok": True, "data": {"raw": args.text, "normalized": normalized}}
            print(json.dumps(result, ensure_ascii=False))
            return

        if args.action == "synthesize-shots":
            if not args.shots_json or not args.output or not args.timing_output:
                raise ValueError("Missing required --shots-json, --output, or --timing-output for synthesize-shots.")
            result = synthesize_shots_batch(
                shots_json_path=args.shots_json,
                output_wav_path=args.output,
                timing_output_path=args.timing_output,
                voice=args.voice,
                voice_label=args.voice_label,
                model_id=args.model_id,
                speed=args.speed,
                normalize_vi=args.normalize_vi,
                temperature=args.temperature,
                top_p=args.top_p,
                cfg_scale=args.cfg_scale,
                audio_repetition_penalty=args.audio_repetition_penalty,
                seed=args.seed,
                sentence_silence=args.sentence_silence,
            )
            print(json.dumps(result, ensure_ascii=False))
            return

        if args.action == "synthesize":
            if not args.text:
                raise ValueError("Missing required --text parameter.")

            result = synthesize_speech(
                text=args.text,
                voice=args.voice,
                output_path=args.output,
                model_id=args.model_id,
                speed=args.speed,
                normalize_vi=args.normalize_vi,
                temperature=args.temperature,
                top_p=args.top_p,
                cfg_scale=args.cfg_scale,
                audio_repetition_penalty=args.audio_repetition_penalty,
                seed=args.seed,
                sentence_silence=args.sentence_silence,
            )
            print(json.dumps(result, ensure_ascii=False))
            return

    except Exception as e:
        error_res = {
            "ok": False,
            "errorCode": "ZERO_TTS_EXECUTION_FAILED",
            "error": str(e),
        }
        print(json.dumps(error_res, ensure_ascii=False))
        sys.exit(1)


if __name__ == "__main__":
    main()
