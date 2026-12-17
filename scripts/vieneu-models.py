"""Download only ONNX assets, sequentially, to the lab's private cache."""
import os
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1] / ".vendor" / "vieneu"
os.environ.update(HF_HOME=str(root / "hf"), HF_HUB_DISABLE_XET="1",
                  HF_HUB_DISABLE_TELEMETRY="1", HF_HUB_DISABLE_IMPLICIT_TOKEN="1")

from huggingface_hub import hf_hub_download
from vieneu._v3_turbo_engine import onnx_runtime_lite as turbo

mode = sys.argv[1] if len(sys.argv) > 1 else "turbo"
if mode == "turbo":
    for repo, folder, files in [
        (turbo._V3_REPO, "onnx_update", turbo._GRAPH_FILES),
        (turbo._CODEC_REPO, "", turbo._CODEC_FILES),
        (turbo._V3_REPO, "", ["speaker_encoder.onnx"]),
    ]:
        for name in files:
            hf_hub_download(repo, name, subfolder=folder)
elif mode == "denoise":
    hf_hub_download(turbo._V3_REPO, "denoiser.onnx")
elif mode == "zero":
    from huggingface_hub import snapshot_download
    snapshot_download("zeroweight-ai/ZeroTTS", local_dir=root / "zero", max_workers=1,
                      allow_patterns=["config.json", "tokenizer.json", "*.npy", "onnx/*",
                                      "voices/index.json", "voices/maichi/*"])
else:
    raise SystemExit("Expected turbo, denoise or zero")
(root / (mode + ".ready")).touch()
print(mode, "ready")
