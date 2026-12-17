import { execFileSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";

import { getZeroTtsRunnerScriptPath, resolvePythonExecutable } from "./zerotts";

/**
 * ONNX Runtime 1.22+ rejects graphs whose external data resolves outside the
 * model file's directory. The Hugging Face cache is built out of symlinks into
 * `blobs/`, so a ZeroTTS snapshot trips that validation. The runner therefore
 * materializes the snapshot into a real (hardlinked) directory.
 *
 * These tests drive the Python helpers directly against a synthetic
 * Hugging-Face-style cache, so they need no network and no model download.
 */

const pythonBin = resolvePythonExecutable();
const runnerPath = getZeroTtsRunnerScriptPath();

const pythonAvailable = (() => {
  try {
    execFileSync(pythonBin, ["-c", "print('ok')"], { stdio: "pipe" });
    return true;
  } catch {
    return false;
  }
})();

const HELPER_SCRIPT = String.raw`
import importlib.util, json, os, sys

spec = importlib.util.spec_from_file_location("zerotts_runner", sys.argv[1])
module = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(module)

target = module.materialize_model_dir(sys.argv[2], sys.argv[3])
resolved = module.resolve_local_model_dir(sys.argv[2])

print(json.dumps({"target": str(target), "resolved": str(resolved)}))
`;

const tempRoots: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempRoots.push(dir);
  return dir;
}

/**
 * Builds the layout the Hugging Face hub cache uses:
 *   hub/blobs/<sha>        -> ../../blobs/<prefix>/<sha>   (blob symlink)
 *   hub/snapshots/rev/...  -> ../../../blobs/<sha>         (snapshot symlink)
 * The model graph and its `.data` file land in *different* blob folders,
 * which is exactly what ONNX Runtime refuses to load.
 */
function createSymlinkedModelFixture(): string {
  const hub = path.join(makeTempDir("zerotts-hf-"), "hub");
  const blobs = path.join(hub, "blobs");
  const snapshot = path.join(hub, "snapshots", "rev1");

  mkdirSync(path.join(blobs, "aa"), { recursive: true });
  mkdirSync(path.join(blobs, "bb"), { recursive: true });
  mkdirSync(path.join(blobs, "cc"), { recursive: true });
  mkdirSync(path.join(snapshot, "onnx", "codec"), { recursive: true });

  const graphSha = "aa0123456789abcdef";
  const dataSha = "bbfedcba9876543210";
  writeFileSync(path.join(blobs, "aa", graphSha), "GRAPH-BYTES");
  writeFileSync(path.join(blobs, "bb", dataSha), "DATA-BYTES");
  writeFileSync(path.join(blobs, "cc", "voice.npz"), "VOICE-BYTES");

  symlinkSync(path.join("aa", graphSha), path.join(blobs, graphSha));
  symlinkSync(path.join("bb", dataSha), path.join(blobs, dataSha));

  // A directory symlink (hand-made model dirs do this; the hub cache does not).
  symlinkSync(path.join("..", "..", "blobs", "cc"), path.join(snapshot, "voices"));

  symlinkSync(
    path.join("..", "..", "..", "..", "blobs", graphSha),
    path.join(snapshot, "onnx", "codec", "moss_decode.onnx"),
  );
  symlinkSync(
    path.join("..", "..", "..", "..", "blobs", dataSha),
    path.join(snapshot, "onnx", "codec", "moss_decode_shared.data"),
  );
  writeFileSync(path.join(snapshot, "config.json"), '{"num_codebooks": 4}');

  return snapshot;
}

function runHelper(sourceDir: string, targetDir: string, cacheDir: string) {
  const stdout = execFileSync(
    pythonBin,
    ["-c", HELPER_SCRIPT, runnerPath, sourceDir, targetDir],
    {
      encoding: "utf8",
      env: { ...process.env, ZEROTTS_MODEL_CACHE_DIR: cacheDir },
    },
  );
  return JSON.parse(stdout.trim().split("\n").pop() as string) as {
    target: string;
    resolved: string;
  };
}

afterAll(() => {
  for (const dir of tempRoots) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe.skipIf(!pythonAvailable)("ZeroTTS runner model materialization", () => {
  it("converts a symlinked Hugging Face snapshot into real files", () => {
    const source = createSymlinkedModelFixture();
    const target = path.join(makeTempDir("zerotts-materialized-"), "model");
    const cacheDir = makeTempDir("zerotts-cache-");

    const result = runHelper(source, target, cacheDir);

    expect(result.target).toBe(target);
    expect(existsSync(path.join(target, ".omnivideo-model.json"))).toBe(true);

    for (const relative of [
      path.join("onnx", "codec", "moss_decode.onnx"),
      path.join("onnx", "codec", "moss_decode_shared.data"),
    ]) {
      const file = path.join(target, relative);
      expect(existsSync(file)).toBe(true);
      expect(lstatSync(file).isSymbolicLink()).toBe(false);
    }

    expect(readFileSync(path.join(target, "onnx", "codec", "moss_decode.onnx"), "utf8")).toBe(
      "GRAPH-BYTES",
    );
    expect(
      readFileSync(path.join(target, "onnx", "codec", "moss_decode_shared.data"), "utf8"),
    ).toBe("DATA-BYTES");
    expect(readFileSync(path.join(target, "config.json"), "utf8")).toBe('{"num_codebooks": 4}');

    // A symlinked *directory* must be materialized in full, not dropped.
    const voicesFile = path.join(target, "voices", "voice.npz");
    expect(existsSync(voicesFile)).toBe(true);
    expect(lstatSync(voicesFile).isSymbolicLink()).toBe(false);
    expect(readFileSync(voicesFile, "utf8")).toBe("VOICE-BYTES");
  });

  it("creates a hardlink instead of duplicating model bytes when possible", () => {
    const source = createSymlinkedModelFixture();
    const target = path.join(makeTempDir("zerotts-materialized-"), "model");
    const cacheDir = makeTempDir("zerotts-cache-");

    runHelper(source, target, cacheDir);

    const sourceStat = lstatSync(path.join(source, "onnx", "codec", "moss_decode.onnx"));
    const targetStat = lstatSync(path.join(target, "onnx", "codec", "moss_decode.onnx"));
    // The materialized copy must share the blob inode (hardlink), not carry a
    // second copy of the model bytes.
    const blobStat = lstatSync(
      path.join(source, "..", "..", "blobs", "aa", "aa0123456789abcdef"),
    );
    expect(sourceStat.isSymbolicLink()).toBe(true);
    expect(targetStat.isSymbolicLink()).toBe(false);
    expect(targetStat.ino).toBe(blobStat.ino);
  });

  it("reuses a complete materialized directory without rewriting it", () => {
    const source = createSymlinkedModelFixture();
    const target = path.join(makeTempDir("zerotts-materialized-"), "model");
    const cacheDir = makeTempDir("zerotts-cache-");

    runHelper(source, target, cacheDir);
    const firstInode = lstatSync(path.join(target, "onnx", "codec", "moss_decode.onnx")).ino;

    const second = runHelper(source, target, cacheDir);
    const secondInode = lstatSync(path.join(target, "onnx", "codec", "moss_decode.onnx")).ino;

    expect(second.target).toBe(target);
    expect(secondInode).toBe(firstInode);
  });

  it("returns a symlink-free model directory untouched and caches symlinked ones", () => {
    const source = createSymlinkedModelFixture();
    const localDir = path.join(makeTempDir("zerotts-local-"), "model");
    mkdirSync(path.join(localDir, "onnx"), { recursive: true });
    writeFileSync(path.join(localDir, "config.json"), "{}");
    writeFileSync(path.join(localDir, "onnx", "text_encoder.onnx"), "GRAPH");

    const direct = runHelper(
      localDir,
      path.join(makeTempDir("zerotts-materialized-"), "model"),
      makeTempDir("zerotts-cache-"),
    );
    expect(direct.resolved).toBe(realpathSync(localDir));

    const cacheDir = makeTempDir("zerotts-cache-");
    const cached = runHelper(source, path.join(makeTempDir("zerotts-materialized-"), "model"), cacheDir);
    expect(cached.resolved.startsWith(realpathSync(cacheDir))).toBe(true);
    expect(lstatSync(cached.resolved).isDirectory()).toBe(true);
  });

  it("resolves ffmpeg and applies pitch-preserving 1.2x speed even when cwd is outside repo root", () => {
    const tmpDir = makeTempDir("zerotts-speed-");
    const speedScript = String.raw`
import importlib.util, json, math, struct, sys, wave

spec = importlib.util.spec_from_file_location("zerotts_runner", sys.argv[1])
module = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(module)

ffmpeg_bin, dyld_dir = module.resolve_ffmpeg_binary()
assert ffmpeg_bin is not None, "Expected resolve_ffmpeg_binary() to locate ffmpeg"

in_wav = sys.argv[2]
out_wav = sys.argv[3]
sr = 48000
frames = sr * 3  # 3.00s @ 48kHz
with wave.open(in_wav, "wb") as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    samples = [int(12000 * math.sin(2 * math.pi * 220 * i / sr)) for i in range(frames)]
    wf.writeframes(struct.pack("<" + "h" * len(samples), *samples))

module.apply_audio_speed(in_wav, out_wav, 1.2)
with wave.open(out_wav, "rb") as wf:
    out_dur = wf.getnframes() / float(wf.getframerate())
    out_sr = wf.getframerate()

print(json.dumps({"ffmpeg": ffmpeg_bin, "outDur": round(out_dur, 3), "outSr": out_sr}))
`;
    const inWav = path.join(tmpDir, "in.wav");
    const outWav = path.join(tmpDir, "out_12x.wav");
    const stdout = execFileSync(pythonBin, ["-c", speedScript, runnerPath, inWav, outWav], {
      cwd: tmpDir,
      encoding: "utf8",
    });
    const parsed = JSON.parse(stdout.trim().split("\n").pop() as string) as {
      ffmpeg: string;
      outDur: number;
      outSr: number;
    };
    expect(existsSync(parsed.ffmpeg)).toBe(true);
    expect(parsed.outSr).toBe(48000);
    // 3.0s scaled at 1.2x -> ~2.50s
    expect(parsed.outDur).toBeGreaterThan(2.42);
    expect(parsed.outDur).toBeLessThan(2.58);
  });

  it("rejects synthesize-shots when required CLI paths are missing", () => {
    let failed = false;
    try {
      execFileSync(pythonBin, [runnerPath, "--action", "synthesize-shots"], {
        encoding: "utf8",
        stdio: "pipe",
      });
    } catch (err) {
      failed = true;
      const out = (err as { stdout?: string }).stdout ?? "";
      expect(out).toContain("ZERO_TTS_EXECUTION_FAILED");
    }
    expect(failed).toBe(true);
  });
});

it.skipIf(!pythonAvailable)("limits graph threads, disables spinning during load and restores ORT", () => {
  const script = String.raw`
import runpy,sys,types
from unittest.mock import MagicMock
runner=runpy.run_path(sys.argv[1])
options=MagicMock()
factory=MagicMock(return_value=options)
ort=types.SimpleNamespace(SessionOptions=factory)
def load(path, **kwargs):
    assert 1 <= kwargs["intra_op_num_threads"] <= 2
    ort.SessionOptions().add_session_config_entry.assert_called_once_with("session.intra_op.allow_spinning","0")
    return object()
sys.modules["onnxruntime"]=ort
sys.modules["zerotts"]=types.SimpleNamespace(voices=MagicMock(), ZeroTTS=types.SimpleNamespace(from_pretrained=load))
sys.modules["zerotts.voices"]=sys.modules["zerotts"].voices
get=runner["get_or_create_tts"]
get.__globals__["resolve_local_model_dir"]=lambda name: "local"
assert get() is get()
assert ort.SessionOptions is factory
`;
  execFileSync(pythonBin, ["-c", script, runnerPath]);
});
