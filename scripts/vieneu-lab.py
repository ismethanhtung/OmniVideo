"""Local, short-lived VieNeu v3 Turbo lab worker (4-Pillar Uniformity Engine: Split-RVQ + Hybrid Chunk-1 Anchor + Spectral-Loudness Lock)."""
import ctypes
import fcntl
import json
import os
from pathlib import Path
import subprocess
import sys
import time
import wave

ROOT = Path(__file__).resolve().parents[1]
LAB = ROOT / ".vendor/vieneu"
FFMPEG = ROOT / "node_modules/ffmpeg-static/ffmpeg"
MIB = 1024**2

PRESETS = {
    "story": dict(
        temperature=0.55, top_k=18, top_p=0.88, repetition_penalty=1.08,
        split_rvq=True, anchor_ratio=0.70, calm_punct=True,
        merge_lines=True, gap_s=0.48, match_rms=True, master=True,
    ),
    "story_pro": dict(
        temperature=0.55, top_k=18, top_p=0.88, repetition_penalty=1.08,
        split_rvq=True, anchor_ratio=0.70, calm_punct=True,
        merge_lines=True, gap_s=0.48, match_rms=True, master=True,
    ),
    "faithful": dict(
        temperature=0.50, top_k=16, top_p=0.85, repetition_penalty=1.08,
        split_rvq=True, anchor_ratio=0.70, calm_punct=True,
        merge_lines=True, gap_s=0.48, match_rms=True, master=True,
    ),
    "default": dict(
        temperature=0.80, top_k=25, top_p=0.95, repetition_penalty=1.20,
        split_rvq=False, anchor_ratio=0.0, calm_punct=False,
        merge_lines=False, gap_s=None, match_rms=False, master=False,
    ),
}


def thermal_reader():
    if sys.platform != "darwin":
        return lambda: 0
    ctypes.CDLL("/System/Library/Frameworks/Foundation.framework/Foundation")
    objc = ctypes.CDLL("/usr/lib/libobjc.A.dylib")
    ptr = ctypes.c_void_p
    for fn in (objc.objc_getClass, objc.sel_registerName):
        fn.restype = ptr
        fn.argtypes = [ctypes.c_char_p]
    send = ctypes.CFUNCTYPE(ptr, ptr, ptr)(("objc_msgSend", objc))
    info = send(objc.objc_getClass(b"NSProcessInfo"), objc.sel_registerName(b"processInfo"))
    if not info:
        raise RuntimeError("NSProcessInfo")
    state = ctypes.CFUNCTYPE(ctypes.c_long, ptr, ptr)(("objc_msgSend", objc))
    selector = objc.sel_registerName(b"thermalState")
    return lambda: state(info, selector)


def guard(mode, thermal, available, rss, starting):
    if thermal >= 2:
        return "HOT"
    minimum = {"turbo": 1600, "zero": 1550}[mode] if starting else 400
    if available < minimum or rss > 2048:
        return "MEMORY"


def supervise(job, work):
    with (LAB / "job.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            return {"error": "BUSY"}
        return monitor(job, work)


def monitor(job, work):
    import psutil
    thermal = thermal_reader()
    mode = job["mode"]
    failure = guard(mode, thermal(), psutil.virtual_memory().available / MIB, 0, True)
    if failure:
        return {"error": failure}
    threads = str(job["threads"])
    os.environ.update(HF_HUB_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
                      OMP_NUM_THREADS=threads, VECLIB_MAXIMUM_THREADS=threads,
                      OPENBLAS_NUM_THREADS=threads, MKL_NUM_THREADS=threads,
                      RAYON_NUM_THREADS=threads, TOKENIZERS_PARALLELISM="false")
    try:
        os.nice(10)
    except OSError:
        pass
    if mode == "zero":
        command = [ROOT / ".venv/bin/python3", ROOT / "src/lib/multilingual-audio/zerotts-runner.py",
                   "--model-id", LAB / "zero", "--voice", ROOT / "public/clone /1.zip", "--text=" + job["text"],
                   "--output", work / "voice.wav", "--speed", "1.2", "--seed", "42",
                   "--normalize-vi", "--cfg-scale", "1.0", "--sentence-silence", "0.2"]
    else:
        os.environ["HF_HOME"] = str(LAB / "hf")
        command = [sys.executable, __file__, work, "infer"]
    timeout_s = 180 if (mode == "turbo" and not job.get("enroll") and len(job.get("text", "")) > 800) else 120
    start = time.monotonic()
    peak = 0
    with subprocess.Popen(command, stdout=subprocess.DEVNULL) as child:
        proc = psutil.Process(child.pid)
        try:
            while child.poll() is None:
                try:
                    rss = sum(p.memory_info().rss for p in [proc, *proc.children(recursive=True)]) / MIB
                except psutil.NoSuchProcess:
                    continue
                peak = max(peak, rss)
                failure = guard(mode, thermal(), psutil.virtual_memory().available / MIB, rss, False)
                if failure or time.monotonic() - start > timeout_s:
                    return {"error": failure or "TIMEOUT"}
                time.sleep(.25)
        finally:
            if child.poll() is None:
                for descendant in proc.children(recursive=True):
                    try:
                        descendant.kill()
                    except psutil.NoSuchProcess:
                        pass
                child.kill()
    if child.returncode:
        return {"error": "REFERENCE" if child.returncode == 42 else "DENOISER" if child.returncode == 43 else "ENGINE"}
    elapsed = time.monotonic() - start
    extra = {}
    meta_path = work / "meta.json"
    if meta_path.is_file():
        try:
            extra = json.loads(meta_path.read_text(encoding="utf-8"))
        except Exception:
            extra = {}
    if job.get("enroll"):
        return dict(seconds=elapsed, memory=round(peak), **extra)
    with wave.open(str(work / "voice.wav")) as audio:
        duration = audio.getnframes() / audio.getframerate()
        if not duration or audio.getframerate() != 48000:
            return {"error": "ENGINE"}
    return dict(seconds=elapsed, duration=duration, rtf=elapsed / duration, memory=round(peak),
                filtered=(work / "filtered.wav").is_file(), **extra)


def headroom(audio):
    import numpy as np
    peak = float(np.max(np.abs(audio))) if len(audio) else 0
    if not np.isfinite(peak) or peak < .0001:
        raise ValueError("Empty audio")
    return audio * min(1., .89 / peak)


def normalize_lufs20(wav, sr, target_rms=0.10, max_peak=0.88):
    """Normalize active speech RMS to ~-20 dBFS to match VieNeu v3 Turbo training distribution."""
    import numpy as np
    wav = np.asarray(wav, dtype=np.float32)
    win = max(1, int(0.05 * sr))
    n = len(wav) // win
    if n > 0:
        rms = np.sqrt(np.mean(wav[:n * win].reshape(n, win) ** 2, axis=1))
        thresh = max(float(np.max(rms)) * 0.05, 1e-4)
        active = rms[rms >= thresh]
        cur = float(np.sqrt(np.mean(active ** 2))) if len(active) else float(np.sqrt(np.mean(wav ** 2)))
    else:
        cur = float(np.sqrt(np.mean(wav ** 2))) if len(wav) else 0.0
    if not np.isfinite(cur) or cur < 1e-5:
        return wav
    gain = target_rms / cur
    peak = float(np.max(np.abs(wav)))
    if peak * gain > max_peak:
        gain = max_peak / peak
    return (wav * gain).astype(np.float32)


def strip_dead_silences(wav, sr, thresh_db=-38.0, max_pause_s=0.08, keep_pause_s=0.02):
    """Remove long dead silences before x-vector extraction so Kaldi fbank CMVN is not skewed."""
    import numpy as np
    wav = np.asarray(wav, dtype=np.float32)
    win = max(1, int(0.02 * sr))
    n = len(wav) // win
    if n < 4:
        return wav
    rms_db = 20.0 * np.log10(np.sqrt(np.mean(wav[:n * win].reshape(n, win) ** 2, axis=1)) + 1e-9)
    silent = rms_db < thresh_db
    spans = []
    in_speech = False
    start = 0
    for i, is_sil in enumerate(silent):
        if not is_sil and not in_speech:
            in_speech = True
            start = i
        elif is_sil and in_speech:
            in_speech = False
            spans.append((start, i))
    if in_speech:
        spans.append((start, n))
    if not spans:
        return wav
    pad_w = max(1, int(0.03 * sr) // win)
    max_gap_w = int(max_pause_s * sr) // win
    keep_samps = int(keep_pause_s * sr)
    fade_n = max(1, int(0.008 * sr))
    ramp = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, fade_n))).astype(np.float32)
    pieces = []
    for idx, (a, b) in enumerate(spans):
        a_s = max(0, (a - pad_w) * win)
        b_s = min(len(wav), (b + pad_w) * win)
        seg = wav[a_s:b_s].copy()
        if len(seg) > 2 * fade_n:
            seg[:fade_n] *= ramp
            seg[-fade_n:] *= ramp[::-1]
        if idx > 0:
            prev_b = spans[idx - 1][1]
            if a - prev_b > max_gap_w:
                if keep_samps > 0:
                    pieces.append(np.zeros(keep_samps, dtype=np.float32))
            else:
                orig_gap = wav[min(len(wav), (prev_b + pad_w) * win):a_s]
                if len(orig_gap):
                    pieces.append(orig_gap)
        pieces.append(seg)
    out = np.concatenate(pieces).astype(np.float32)
    return out if len(out) >= int(1.5 * sr) else wav


def trim_clip_edges(wav, sr, pad_s=0.04):
    import numpy as np
    wav = np.asarray(wav, dtype=np.float32)
    win = max(1, int(0.02 * sr))
    n = len(wav) // win
    if n < 4:
        return wav
    rms = np.sqrt(np.mean(wav[:n * win].reshape(n, win) ** 2, axis=1))
    above = np.flatnonzero(rms > 0.008)
    if not len(above):
        return wav
    pad = int(pad_s * sr)
    trimmed = wav[max(0, int(above[0]) * win - pad):min(len(wav), (int(above[-1]) + 1) * win + pad)]
    return trimmed if len(trimmed) >= int(2.5 * sr) else wav


def _has_dialogue(line):
    return any(ch in line for ch in ('"', "“", "”", ":"))


def merge_short_lines(text, max_chars=235):
    """Group consecutive short lines into natural paragraphs while keeping distinct long dialogues separate."""
    blocks = []
    for raw_block in text.replace("\r\n", "\n").split("\n\n"):
        lines = [line.strip() for line in raw_block.split("\n") if line.strip()]
        if not lines:
            continue
        buf = lines[0]
        for line in lines[1:]:
            both_dialogue = _has_dialogue(buf) and _has_dialogue(line) and len(buf) >= 85
            if not both_dialogue and len(buf) + 1 + len(line) <= max_chars:
                buf = f"{buf} {line}"
            else:
                blocks.append(buf)
                buf = line
        blocks.append(buf)
    return "\n".join(blocks)


def smooth_band_profile(wav, sr):
    """Measure active RMS + 3 broad octave-smoothed band energies (chest warmth, vocal core, presence)."""
    import numpy as np
    win = max(1, int(0.03 * sr))
    n = len(wav) // win
    if n >= 4:
        frames = wav[:n * win].reshape(n, win)
        f_rms = np.sqrt(np.mean(frames ** 2, axis=1))
        active = frames[f_rms >= max(float(np.max(f_rms)) * 0.08, 1e-4)]
        act = active.reshape(-1) if len(active) else wav
    else:
        act = wav
    rms = float(np.sqrt(np.mean(act ** 2))) + 1e-8
    n_fft, hop = 2048, 1024
    if len(act) < n_fft:
        return rms, np.ones(3, dtype=np.float32)
    n_frames = 1 + (len(act) - n_fft) // hop
    hann = np.hanning(n_fft).astype(np.float32)
    idx = np.arange(n_fft)[None, :] + hop * np.arange(n_frames)[:, None]
    spec = np.mean(np.abs(np.fft.rfft(act[idx] * hann[None, :], axis=1)) ** 2, axis=0)
    freqs = np.fft.rfftfreq(n_fft, 1.0 / sr)
    bands = [(90.0, 380.0), (380.0, 2200.0), (2200.0, 6000.0)]
    e = np.array([float(np.sqrt(np.mean(spec[(freqs >= a) & (freqs < b)]) + 1e-12)) for a, b in bands], dtype=np.float32)
    return rms, e / (float(np.mean(e)) + 1e-9)


def match_chunk_to_anchor(wav, sr, ref_rms, ref_bands, max_eq_db=1.6):
    """Gentle zero-phase smooth 3-band spectral tilt (±1.6 dB max) + 75% active RMS lock to Chunk 1."""
    import numpy as np
    cur_rms, cur_bands = smooth_band_profile(wav, sr)
    lim = 10.0 ** (max_eq_db / 20.0)
    ratios = np.clip(ref_bands / (cur_bands + 1e-9), 1.0 / lim, lim)
    freqs = np.fft.rfftfreq(len(wav), 1.0 / sr)
    centers = np.log10(np.array([80.0, 200.0, 1000.0, 3800.0, 12000.0]))
    gains_db = np.array([0.0, 20 * np.log10(ratios[0]), 20 * np.log10(ratios[1]), 20 * np.log10(ratios[2]), 0.0])
    curve_db = np.interp(np.log10(np.maximum(freqs, 20.0)), centers, gains_db)
    gain_curve = (10.0 ** (curve_db / 20.0)).astype(np.float32)

    matched = np.fft.irfft(np.fft.rfft(wav) * gain_curve, n=len(wav)).astype(np.float32)
    new_rms, _ = smooth_band_profile(matched, sr)
    rms_gain = float(np.clip((ref_rms / (new_rms + 1e-8)) ** 0.75, 0.72, 1.38))
    matched = matched * rms_gain
    peak = float(np.max(np.abs(matched)))
    if peak > 0.89:
        matched = matched * (0.89 / peak)

    fade = min(int(0.010 * sr), len(matched) // 4)
    if fade > 0:
        ramp = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, fade))).astype(np.float32)
        matched[:fade] *= ramp
        matched[-fade:] *= ramp[::-1]
    return matched


def trim_active_rvq_frames(frames, wav):
    """Strip trailing silence frames from Chunk 1 RVQ codes so the Hybrid Anchor stays dense with vocal timbre."""
    import numpy as np
    win = 3840  # 1 MOSS codec frame @ 48 kHz = 80 ms
    n = min(len(frames), len(wav) // win)
    if n < 10:
        return frames[:95]
    rms = np.sqrt(np.mean(wav[:n * win].reshape(n, win) ** 2, axis=1))
    above = np.flatnonzero(rms > 0.008)
    if not len(above):
        return frames[:95]
    clean = frames[max(0, int(above[0])):min(len(frames), int(above[-1]) + 2)]
    return clean[:95] if len(clean) >= 35 else frames[:95]


def generate_frames_split_rvq(
    eng, phonemes, speaker_emb, ref_codes,
    temp_0=0.55, top_k_0=18, top_p_0=0.88, rep_0=1.08,
    temp_fine=0.24, top_k_fine=8, top_p_fine=0.75,
):
    """Dual-temperature RVQ generator: expressive prosody on ch=0, locked vocal formants on ch=1..15 (rep=1.0)."""
    import numpy as np
    from vieneu._v3_turbo_engine.rep_history import DEFAULT_REP_WINDOW, RepetitionHistory
    from vieneu_utils.core_utils import max_expected_frames

    cap = min(300, max_expected_frames(phonemes))
    style_id = eng._resolve_style_id()
    anchor = eng._speaker_anchor(speaker_emb)
    rows = eng._build_rows(phonemes, ref_codes, style_id)
    prompt_embeds = eng._embed_rows(rows, anchor)

    pre = eng.sess_pre.run(None, {"inputs_embeds": prompt_embeds})
    past_k = [pre[1 + i] for i in range(eng.L)]
    past_v = [pre[1 + eng.L + i] for i in range(eng.L)]
    h = pre[0][:, -1]
    t_prompt = prompt_embeds.shape[1]
    hist = RepetitionHistory(eng.n_vq, DEFAULT_REP_WINDOW)
    hidden_dim = eng.hidden
    frames = []

    for t in range(cap):
        cond = h[0].astype(np.float32)
        txt = eng.text_emb[eng.sgs].astype(np.float32)
        tok = np.stack([cond, txt])[None].astype(np.float32)
        feed = {"token_emb": tok, "position_ids": np.array([[0, 1]], np.int64)}
        feed.update(eng._empty_past())
        out = eng.sess_ac.run(None, feed)
        hidden = out[0]
        pk, pv = eng._split_past(out, eng.L_loc)
        slot0 = hidden[0, 0]

        logits0 = hidden[0, 1].astype(np.float32) @ eng.audio_emb[0].T
        c0 = eng._sample(logits0, temp_0, top_k_0, top_p_0, rep_0, hist[0] if rep_0 != 1.0 else None)
        if rep_0 != 1.0:
            hist[0].add(c0)
        codes = [c0]

        for ch in range(1, eng.n_vq):
            emb = eng.audio_emb[ch - 1][codes[-1]].astype(np.float32)
            feed_ac = {"token_emb": emb.reshape(1, 1, hidden_dim), "position_ids": np.array([[ch + 1]], np.int64)}
            feed_ac.update(eng._past_feed(pk, pv))
            out_ac = eng.sess_ac.run(None, feed_ac)
            hidden_ac = out_ac[0]
            pk, pv = eng._split_past(out_ac, eng.L_loc)
            logits_c = hidden_ac[0, 0].astype(np.float32) @ eng.audio_emb[ch].T
            cc = eng._sample(logits_c, temp_fine, top_k_fine, top_p_fine, 1.0, None)
            codes.append(cc)

        frames.append(np.asarray(codes, dtype=np.int64))
        text_logits = slot0.astype(np.float32) @ eng.text_emb.T
        if int(text_logits.argmax()) == eng.eos_speech:
            break

        slot = np.full((1, 1, eng.n_vq + 1), eng.audio_pad, dtype=np.int64)
        slot[:, :, 0] = eng.sgs
        slot[0, 0, 1:] = codes
        se = eng._embed_rows(slot[0], anchor)
        feed_dec = {"inputs_embeds": se, "position_ids": np.array([[t_prompt + t]], np.int64)}
        for i in range(eng.L):
            feed_dec[f"past_k_{i}"] = past_k[i]
            feed_dec[f"past_v_{i}"] = past_v[i]
        out_dec = eng.sess_dec.run(None, feed_dec)
        h = out_dec[0][:, 0]
        past_k = [out_dec[1 + i] for i in range(eng.L)]
        past_v = [out_dec[1 + eng.L + i] for i in range(eng.L)]

    return np.stack(frames) if frames else np.zeros((0, eng.n_vq), dtype=np.int64)


def encode_turbo_reference(tts, work, clip, rate, denoise, full_audio=None):
    import soundfile as sf

    if denoise and tts.engine.denoiser is None:
        sys.exit(43)
    reference = work / "selected.wav"
    sf.write(reference, clip, rate, subtype="FLOAT")
    speaker, codes = tts.encode_reference(reference, denoise=denoise)
    if full_audio is not None and len(full_audio) > len(clip):
        wav_full = strip_dead_silences(full_audio, rate)
        sr_full = rate
        if denoise and tts.engine.denoiser is not None:
            wav_full = tts.engine.denoiser.denoise(wav_full, sr_full)
            sr_full = 44100
        speaker = tts.engine.extract_speaker_emb(wav_full, sr_full)
    return {"speaker_emb": speaker, "codes": codes}


def resolve_sampling(job):
    base = dict(PRESETS.get(job.get("preset", "story"), PRESETS["story"]))
    for key in ("temperature", "top_k", "top_p", "repetition_penalty", "gap_s", "merge_lines", "match_rms", "master", "split_rvq", "anchor_ratio", "calm_punct"):
        if key in job and job[key] is not None:
            base[key] = job[key]
    return base


def _streaming_codec_available():
    hf_dir = LAB / "hf"
    return any(hf_dir.rglob("codec_browser_onnx_meta.json"))


def infer(job, work):
    import numpy as np
    import soundfile as sf
    from vieneu import Vieneu
    import onnxruntime as ort
    ort.disable_telemetry_events()

    is_enroll = bool(job.get("enroll"))
    need_denoise = bool(job.get("clean", False)) and not job.get("saved")
    skip_decode_full = (not is_enroll) and _streaming_codec_available()
    skip_sessions = set()
    if not need_denoise:
        skip_sessions.add("denoiser.onnx")
    if skip_decode_full:
        skip_sessions.add("moss_audio_tokenizer_decode_full.onnx")
    if is_enroll:
        skip_sessions.update({
            "vieneu_prefill.onnx",
            "vieneu_decode_step.onnx",
            "vieneu_acoustic_cached.onnx",
            "moss_audio_tokenizer_decode_full.onnx",
            "moss_audio_tokenizer_decode_step.onnx",
        })

    original = ort.InferenceSession

    class LeanSession(original):
        def __init__(self, path_or_bytes, sess_options=None, *args, **kwargs):
            if Path(str(path_or_bytes)).name in skip_sessions:
                return
            opts = sess_options or ort.SessionOptions()
            opts.intra_op_num_threads = job["threads"]
            opts.inter_op_num_threads = 1
            opts.enable_cpu_mem_arena = False
            if sess_options is None:
                opts.add_session_config_entry("session.intra_op.allow_spinning", "0")
            super().__init__(path_or_bytes, opts, *args, **kwargs)

    ort.InferenceSession = LeanSession
    if job["mode"] != "turbo":
        raise ValueError("Expected Turbo")

    full_audio = None
    enroll_meta = {}
    if not job["saved"]:
        try:
            with sf.SoundFile(work / "input") as src:
                if src.format not in ("MP3", "WAV", "WAVEX") or src.channels > 2 or not 8000 <= src.samplerate <= 96000:
                    raise ValueError()
                sr = src.samplerate
                src.seek(int(sr * job["offset"]))
                clip = src.read(round(job.get("length", 7) * sr), dtype="float32", always_2d=True).mean(axis=1)
                if len(clip) < 3 * sr or not np.isfinite(clip).all() or np.max(np.abs(clip)) < .001:
                    raise ValueError()
                clip = trim_clip_edges(normalize_lufs20(clip, sr), sr)
                enroll_meta = dict(
                    refDuration=round(len(clip) / sr, 2),
                    sourceDuration=round(src.frames / sr, 2),
                    hybridFullEmb=False,
                    lufs20=True,
                )
                if src.frames > len(clip):
                    src.seek(0)
                    raw_full = src.read(min(src.frames, round(30 * sr)), dtype="float32", always_2d=True).mean(axis=1)
                    if np.isfinite(raw_full).all() and np.max(np.abs(raw_full)) >= .001:
                        full_audio = normalize_lufs20(raw_full, sr)
                        enroll_meta["hybridFullEmb"] = True
        except (ValueError, RuntimeError):
            sys.exit(42)

    tts = Vieneu(mode="v3turbo", precision="fp32", threads=job["threads"], backend="onnx")
    if job["saved"]:
        with np.load(work / "reference.npz", allow_pickle=False) as saved:
            voice = dict(saved)
    else:
        voice = encode_turbo_reference(tts, work, clip, sr, job.get("clean", False), full_audio=full_audio)
        base_ref_path = work / "base_reference.npz"
        if job.get("anchor_base") and base_ref_path.is_file():
            with np.load(base_ref_path, allow_pickle=False) as base_saved:
                base_emb = np.asarray(base_saved["speaker_emb"], dtype=np.float32).reshape(-1)
            chunk_emb = np.asarray(voice["speaker_emb"], dtype=np.float32).reshape(-1)
            u_base = base_emb / (float(np.linalg.norm(base_emb)) + 1e-9)
            u_chunk = chunk_emb / (float(np.linalg.norm(chunk_emb)) + 1e-9)
            blended = 0.75 * u_base + 0.25 * u_chunk
            blended = (blended / (float(np.linalg.norm(blended)) + 1e-9)) * float(np.linalg.norm(base_emb))
            voice["speaker_emb"] = blended.astype(np.float32)
            enroll_meta["hybridFullEmb"] = True
        if job["save"]:
            np.savez(work / "reference.npz", **voice)
            sf.write(work / "ref_preview.wav", clip, sr, subtype="PCM_16")

    if is_enroll:
        (work / "meta.json").write_text(json.dumps(enroll_meta), encoding="utf-8")
        return

    # 4-Pillar Uniformity 1-Pass Synthesis
    cfg = resolve_sampling(job)
    seed_base = int(job.get("seed", 42))
    raw_text = job["text"].replace("!", ".") if cfg.get("calm_punct") else job["text"]
    text = merge_short_lines(raw_text) if cfg["merge_lines"] else raw_text

    temp_0 = float(cfg["temperature"])
    top_k_0 = int(cfg["top_k"])
    top_p_0 = float(cfg["top_p"])
    rep_0 = float(cfg["repetition_penalty"])
    use_split_rvq = bool(cfg.get("split_rvq", True))
    anchor_ratio = float(cfg.get("anchor_ratio", 0.70))

    from vieneu_utils.core_utils import gaps_to_silence, pause_pad_samples
    from vieneu_utils.phonemize_text import normalize_to_chunks_v3_with_gaps, phonemize_text_with_emotions

    chunks, gaps = normalize_to_chunks_v3_with_gaps(text, max_chars=256)
    if not chunks:
        raise ValueError("Empty text")

    eng = tts.engine
    base_rc = np.asarray(voice["codes"], dtype=np.int64)
    spk = np.asarray(voice["speaker_emb"], dtype=np.float32)

    wavs = []
    chunk_meta = []
    c1_clean_frames = None
    ref_rms, ref_bands = 0.105, None

    for idx, ch in enumerate(chunks):
        np.random.seed(seed_base % (2**31 - 1))
        if use_split_rvq:
            ph = phonemize_text_with_emotions(ch)
            if idx == 0 or anchor_ratio <= 0.0 or c1_clean_frames is None:
                rc = base_rc
            elif anchor_ratio >= 1.0:
                rc = c1_clean_frames
            else:
                n_base = max(16, int(round(96 * (1.0 - anchor_ratio))))
                n_c1 = 96 - n_base
                rc = np.concatenate([base_rc[:n_base], c1_clean_frames[:n_c1]], axis=0)[:96]

            temp_fine = round(min(0.34, max(0.18, temp_0 * 0.44)), 3)
            frames = generate_frames_split_rvq(
                eng, ph, spk, rc,
                temp_0=temp_0, top_k_0=top_k_0, top_p_0=top_p_0, rep_0=rep_0,
                temp_fine=temp_fine, top_k_fine=8, top_p_fine=0.75,
            )
            w = eng._decode_codes(frames)
            if idx == 0:
                c1_clean_frames = trim_active_rvq_frames(frames, w)
                if cfg.get("match_rms"):
                    w = normalize_lufs20(w, tts.sample_rate, target_rms=0.105, max_peak=0.88)
                    ref_rms, ref_bands = smooth_band_profile(w, tts.sample_rate)
            elif cfg.get("match_rms") and ref_bands is not None:
                w = match_chunk_to_anchor(w, tts.sample_rate, ref_rms, ref_bands, max_eq_db=1.6)
        else:
            w = tts.infer(
                ch, voice=voice, use_ref_codes=True, apply_watermark=False,
                temperature=temp_0, top_k=top_k_0, top_p=top_p_0, repetition_penalty=rep_0,
            )
            if cfg.get("match_rms"):
                normed = normalize_lufs20(w, tts.sample_rate, target_rms=0.105, max_peak=0.88)
                w = (0.5 * w + 0.5 * normed).astype(np.float32)

        wavs.append(w)
        chunk_meta.append(dict(text=ch, duration=round(len(w) / tts.sample_rate, 2)))

    silence_ps = [float(cfg["gap_s"])] * max(0, len(wavs) - 1) if cfg.get("gap_s") is not None else gaps_to_silence(gaps)
    parts_list = [wavs[0]]
    offsets = [0.0]
    for i in range(1, len(wavs)):
        pad = pause_pad_samples(wavs[i - 1], wavs[i], tts.sample_rate, silence_ps[i - 1])
        if pad > 0:
            parts_list.append(np.zeros(pad, dtype=np.float32))
        offsets.append(sum(len(p) for p in parts_list) / tts.sample_rate)
        parts_list.append(wavs[i])
    audio = headroom(np.concatenate(parts_list))

    speed = float(job["speed"])
    for item, off in zip(chunk_meta, offsets):
        item["offset"] = round(off / speed, 2)
        item["duration"] = round(item["duration"] / speed, 2)

    (work / "meta.json").write_text(json.dumps(dict(
        mastered=bool(cfg.get("master")),
        chunks=chunk_meta,
    ), ensure_ascii=False), encoding="utf-8")

    filters = []
    if cfg.get("master"):
        filters.append("highpass=f=75,equalizer=f=210:t=q:w=1.0:g=1.1,equalizer=f=5600:t=q:w=1.4:g=-1.8,alimiter=limit=0.89:attack=5:release=50")
    if abs(speed - 1.0) > 1e-4:
        filters.append(f"atempo={speed}")

    if not filters:
        sf.write(work / "voice.wav", audio, tts.sample_rate, subtype="PCM_16")
    else:
        sf.write(work / "raw.wav", audio, tts.sample_rate, subtype="FLOAT")
        subprocess.run([FFMPEG, "-y", "-nostdin", "-v", "error",
                        "-threads", "1", "-filter_threads", "1", "-i", work / "raw.wav",
                        "-af", ",".join(filters), "-ar", "48000", "-ac", "1",
                        work / "voice.wav"], check=True)


if __name__ == "__main__":
    os.umask(0o077)
    directory = Path(sys.argv[1])
    config = json.loads((directory / "job.json").read_text())
    if len(sys.argv) == 3:
        infer(config, directory)
    else:
        print(json.dumps(supervise(config, directory)))
