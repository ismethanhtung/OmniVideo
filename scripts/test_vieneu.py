import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("lab", Path(__file__).with_name("vieneu-lab.py"))
lab = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lab)


class AudioChecks(unittest.TestCase):
    def test_peak_margin_and_silence(self):
        import numpy as np
        signal = np.array([0., -1.4, 1.2])
        limited = lab.headroom(signal)
        self.assertAlmostEqual(abs(limited).max(), .89)
        np.testing.assert_allclose(limited, signal * (.89 / 1.4))
        for bad in (np.zeros(80), np.array([np.nan])):
            with self.assertRaises(ValueError):
                lab.headroom(bad)

    def test_reference_round_trips_float_and_uses_public_encoder(self):
        import numpy as np
        import soundfile as sf
        from tempfile import TemporaryDirectory
        from unittest.mock import MagicMock

        clip = np.array([0., .1234567, -.2345678], dtype=np.float32)
        turbo = MagicMock()
        turbo.encode_reference.return_value = ("speaker", "codes")
        with TemporaryDirectory() as directory:
            work = Path(directory)
            self.assertEqual(lab.encode_turbo_reference(turbo, work, clip, 48000, False),
                             {"speaker_emb": "speaker", "codes": "codes"})
            result, sr = sf.read(work / "selected.wav", dtype="float32")
            np.testing.assert_array_equal(result, clip)
            self.assertEqual(sr, 48000)
            turbo.encode_reference.assert_called_once_with(work / "selected.wav", denoise=False)

    def test_lufs20_normalization_and_line_merging(self):
        import numpy as np
        quiet = np.full(4800, 0.04, dtype=np.float32)
        normed = lab.normalize_lufs20(quiet, 48000, target_rms=0.10, max_peak=0.88)
        self.assertAlmostEqual(float(np.sqrt(np.mean(normed ** 2))), 0.10, places=3)
        merged = lab.merge_short_lines("Câu một.\nCâu hai.\n\nĐoạn mới.", max_chars=235)
        self.assertEqual(merged, "Câu một. Câu hai.\nĐoạn mới.")

    def test_hybrid_full_audio_speaker_embedding(self):
        import numpy as np
        from tempfile import TemporaryDirectory
        from unittest.mock import MagicMock

        clip = np.ones(100, dtype=np.float32) * 0.1
        full = np.ones(400, dtype=np.float32) * 0.1
        turbo = MagicMock()
        turbo.encode_reference.return_value = ("short_speaker", "codes")
        turbo.engine.extract_speaker_emb.return_value = "full_speaker"
        with TemporaryDirectory() as directory:
            res = lab.encode_turbo_reference(turbo, Path(directory), clip, 48000, False, full_audio=full)
            self.assertEqual(res, {"speaker_emb": "full_speaker", "codes": "codes"})
            turbo.engine.extract_speaker_emb.assert_called_once()

    def test_strip_dead_silences_and_resolve_sampling(self):
        import numpy as np
        sr = 16000
        speech = np.sin(np.linspace(0, 200, int(1.0 * sr))).astype(np.float32) * 0.2
        silence = np.zeros(int(1.0 * sr), dtype=np.float32)
        wav = np.concatenate([speech, silence, speech])
        compacted = lab.strip_dead_silences(wav, sr)
        self.assertLess(len(compacted), len(wav))
        cfg = lab.resolve_sampling({"preset": "story", "temperature": 0.66})
        self.assertEqual(cfg["temperature"], 0.66)
        self.assertEqual(cfg["repetition_penalty"], 1.08)
        self.assertTrue(cfg["split_rvq"])

    def test_spectral_anchor_and_rvq_trim(self):
        import numpy as np
        sr = 48000
        t = np.linspace(0, 0.5, int(0.5 * sr), dtype=np.float32)
        anchor = 0.12 * np.sin(2 * np.pi * 220 * t) + 0.04 * np.sin(2 * np.pi * 1200 * t)
        bright = 0.05 * np.sin(2 * np.pi * 220 * t) + 0.10 * np.sin(2 * np.pi * 3500 * t)
        ref_rms, ref_bands = lab.smooth_band_profile(anchor, sr)
        matched = lab.match_chunk_to_anchor(bright, sr, ref_rms, ref_bands, max_eq_db=1.6)
        self.assertEqual(len(matched), len(bright))
        self.assertLessEqual(float(np.max(np.abs(matched))), 0.891)

        frames = np.ones((50, 16), dtype=np.int64)
        wav = np.concatenate([
            np.ones(40 * 3840, dtype=np.float32) * 0.1,
            np.zeros(10 * 3840, dtype=np.float32),
        ])
        trimmed = lab.trim_active_rvq_frames(frames, wav)
        self.assertLessEqual(len(trimmed), 42)
        self.assertGreaterEqual(len(trimmed), 35)


class Guards(unittest.TestCase):
    def test_heat(self):
        for level in (2, 3):
            self.assertEqual(lab.guard("turbo", level, 4096, 0, True), "HOT")
        self.assertIsNone(lab.guard("turbo", 0, 1400, 500, False))

    def test_memory(self):
        self.assertEqual(lab.guard("turbo", 0, 1200, 0, True), "MEMORY")
        self.assertEqual(lab.guard("turbo", 0, 350, 300, False), "MEMORY")
        self.assertEqual(lab.guard("zero", 0, 2500, 2100, False), "MEMORY")

    @patch.object(lab, "thermal_reader", return_value=lambda: 0)
    @patch.object(lab.os, "nice")
    @patch.object(lab.subprocess, "Popen")
    @patch("psutil.virtual_memory")
    @patch("psutil.Process")
    def test_timeout_kills_worker(self, process, memory, popen, nice, reader):
        memory.return_value.available = 4000 * lab.MIB
        process.return_value.memory_info.return_value.rss = 500 * lab.MIB
        child = popen.return_value.__enter__.return_value
        child.poll.return_value = None
        with patch.object(lab.time, "monotonic", side_effect=[0, 121]):
            result = lab.supervise({"mode": "turbo", "threads": 2}, lab.LAB)
        self.assertEqual(result, {"error": "TIMEOUT"})
        nice.assert_called_once_with(10)
        child.kill.assert_called_once()


if __name__ == "__main__":
    unittest.main()
