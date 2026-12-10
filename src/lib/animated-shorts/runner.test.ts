import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildFastStillsRenderArgs,
  listActiveAnimatedShortJobs,
  resolveCompositionNames,
  resolveRemotionConcurrency,
  resolveRemotionGl,
  resolveRenderPreset,
  resolveVoiceCommand,
  selectEpisodeRenderTarget,
  startAnimatedShortJob,
  stopAnimatedShortJob,
} from "./runner";

describe("animated-shorts runner", () => {
  it("resolves Remotion composition names for ep1, ep1long, ep2, ep3, and epN", () => {
    expect(resolveCompositionNames("ep1")).toEqual({
      short: "Short",
      shot: "Shot",
      stills: "Stills",
      outFileName: "episode_1.mp4",
    });
    expect(resolveCompositionNames("ep1long")).toEqual({
      short: "Long",
      shot: "Shot",
      stills: "Stills",
      outFileName: "episode_1_long.mp4",
    });
    expect(resolveCompositionNames("ep10")).toEqual({
      short: "Short10",
      shot: "Shot10",
      stills: "Stills10",
      outFileName: "episode_10.mp4",
    });
  });

  it("defaults to Voice-Only (music: false) in all render presets and scales 720p base compositions to 1080p on final", () => {
    const draft = resolveRenderPreset("draft", "episode_27.mp4");
    expect(draft.outFileName).toBe("episode_27_draft.mp4");
    expect(draft.remotionArgs).toContain("--scale=0.5");
    expect(draft.remotionArgs).toContain("--x264-preset=ultrafast");
    expect(draft.remotionArgs).toContain("--gl=angle");
    expect(draft.remotionArgs.some((a) => a.includes('"music":false'))).toBe(true);

    const balanced = resolveRenderPreset("balanced", "episode_3.mp4");
    expect(balanced.outFileName).toBe("episode_3.mp4");
    expect(balanced.remotionArgs).toContain("--scale=1");
    expect(balanced.remotionArgs).toContain("--crf=22");
    expect(balanced.remotionArgs.some((a) => a.includes('"music":false'))).toBe(true);

    const final720 = resolveRenderPreset("final", "episode_27.mp4", {
      is720pBase: true,
    });
    expect(final720.outFileName).toBe("episode_27_1080p.mp4");
    expect(final720.remotionArgs).toContain("--scale=1.5");
    expect(final720.remotionArgs).toContain("--crf=18");
  });

  it("auto-selects ShortNMaster15 when present in Root.tsx for 2x faster native On-Twos rendering", () => {
    const sampleRoot = [
      '<Composition id="Short27" component={Episode27} width={1280} height={720} fps={30} />',
      '<Composition id="Short27Master15" component={Episode27} width={1280} height={720} fps={15} />',
    ].join("\n");
    expect(selectEpisodeRenderTarget(sampleRoot, "Short27", "final")).toEqual({
      compId: "Short27Master15",
      is720pBase: true,
    });
  });

  it("defaults to /zerotts-voice-lab (zerotts:1.zip @ 1.2x) while supporting piper and Kokoro voices", () => {
    expect(resolveVoiceCommand("ep27")).toEqual({
      script: "scripts/voice-zerotts.mjs",
      args: ["scripts/voice-zerotts.mjs", "ep27", "1.zip", "1.2"],
      detail: "zerotts:1.zip @ 1.2x",
    });

    expect(resolveVoiceCommand("ep3", "piper:duyoryx3175.onnx", 1.15)).toEqual({
      script: "scripts/voice-piper.mjs",
      args: ["scripts/voice-piper.mjs", "ep3", "duyoryx3175.onnx", "1.15"],
      detail: "piper:duyoryx3175.onnx @ 1.15x",
    });

    expect(resolveVoiceCommand("ep2", "am_michael", 1.1)).toEqual({
      script: "scripts/voice.mjs",
      args: ["scripts/voice.mjs", "ep2", "am_michael", "1.1"],
      detail: "am_michael @ 1.1x",
    });
  });

  it("limits stills sequence render strictly to --frames=0-(shotCount-1) instead of rendering 400 frames", () => {
    const args = buildFastStillsRenderArgs({
      publicDir: "/tmp/public",
      stillsComp: "Stills27",
      seqDir: "/tmp/out",
      shotCount: 24,
      frame: 20,
    });
    expect(args).toContain("--frames=0-23");
    expect(args).toContain("--gl=angle");
    expect(args).toContain("--public-dir=/tmp/public");
  });

  it("rejects render cleanly if voice.wav is missing (requiring ONLY Voice, never Music/SFX or Stills)", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omnivideo-runner-"));
    try {
      const epDir = path.join(tmpDir, "animated-shorts", "episodes", "ep99");
      fs.mkdirSync(epDir, { recursive: true });
      fs.writeFileSync(path.join(epDir, "shots.json"), '[{"id":1,"text":"Hi"}]', "utf8");

      const res = startAnimatedShortJob("ep99", "render", { quality: "draft" }, tmpDir);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.error).toContain("voice.wav");
        expect(res.error).toContain("không cần Nhạc/SFX hay Preview");
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("returns error when stopping an episode without an active running job", () => {
    const res = stopAnimatedShortJob("ep_nonexistent");
    expect(res.ok).toBe(false);
  });

  it("supports EC2 NVIDIA GPU overrides (egl, concurrency=4, crf=20, preset=veryfast) via env vars", () => {
    const prevGl = process.env.OMNIVIDEO_REMOTION_GL;
    const prevConc = process.env.OMNIVIDEO_REMOTION_CONCURRENCY;
    const prevCrf = process.env.OMNIVIDEO_SHORT_RENDER_CRF;
    const prevPreset = process.env.OMNIVIDEO_SHORT_RENDER_PRESET;
    try {
      process.env.OMNIVIDEO_REMOTION_GL = "egl";
      process.env.OMNIVIDEO_REMOTION_CONCURRENCY = "4";
      process.env.OMNIVIDEO_SHORT_RENDER_CRF = "20";
      process.env.OMNIVIDEO_SHORT_RENDER_PRESET = "veryfast";

      expect(resolveRemotionGl()).toBe("egl");
      expect(resolveRemotionConcurrency()).toBe(4);

      const finalPreset = resolveRenderPreset("final", "episode_52.mp4", {
        is720pBase: true,
      });
      expect(finalPreset.remotionArgs).toContain("--gl=egl");
      expect(finalPreset.remotionArgs).toContain("--concurrency=4");
      expect(finalPreset.remotionArgs).toContain("--crf=20");
      expect(finalPreset.remotionArgs).toContain("--x264-preset=veryfast");
      expect(Array.isArray(listActiveAnimatedShortJobs())).toBe(true);
    } finally {
      if (prevGl === undefined) delete process.env.OMNIVIDEO_REMOTION_GL;
      else process.env.OMNIVIDEO_REMOTION_GL = prevGl;
      if (prevConc === undefined) delete process.env.OMNIVIDEO_REMOTION_CONCURRENCY;
      else process.env.OMNIVIDEO_REMOTION_CONCURRENCY = prevConc;
      if (prevCrf === undefined) delete process.env.OMNIVIDEO_SHORT_RENDER_CRF;
      else process.env.OMNIVIDEO_SHORT_RENDER_CRF = prevCrf;
      if (prevPreset === undefined) delete process.env.OMNIVIDEO_SHORT_RENDER_PRESET;
      else process.env.OMNIVIDEO_SHORT_RENDER_PRESET = prevPreset;
    }
  });
});
