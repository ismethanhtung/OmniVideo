import { describe, expect, it, vi } from "vitest";

import {
  clampKokoroGap,
  clampKokoroSpeed,
  generateKokoroSpeech,
  KokoroTtsError,
  sanitizeKokoroVoice,
} from "./kokoro-tts";

describe("kokoro-tts", () => {
  it("sanitizes voice and clamps speed/gap", () => {
    expect(sanitizeKokoroVoice("am_michael; rm -rf /")).toBe("am_michaelrm-rf");
    expect(sanitizeKokoroVoice("")).toBe("am_michael");
    expect(clampKokoroSpeed(1.15)).toBe(1.15);
    expect(clampKokoroSpeed(0.1)).toBe(0.5);
    expect(clampKokoroSpeed(5.0)).toBe(2.0);
    expect(clampKokoroSpeed(undefined)).toBe(1.15);
    expect(clampKokoroGap(-1)).toBe(0);
    expect(clampKokoroGap(2.5)).toBe(1.0);
  });

  it("rejects empty text with KOKORO_TTS_EMPTY_TEXT (400)", async () => {
    await expect(generateKokoroSpeech({ text: "   " })).rejects.toMatchObject({
      name: "KokoroTtsError",
      code: "KOKORO_TTS_EMPTY_TEXT",
      status: 400,
    });
  });

  it("throws KOKORO_TTS_RUNTIME_MISSING when kokoro-js is not installed", async () => {
    const existsSyncFn = vi.fn((filePath: string) =>
      filePath.endsWith("kokoro-benchmark.mjs"),
    );

    await expect(
      generateKokoroSpeech({ text: "Hello world" }, { existsSyncFn }),
    ).rejects.toMatchObject({
      name: "KokoroTtsError",
      code: "KOKORO_TTS_RUNTIME_MISSING",
      status: 500,
    });
  });

  it("returns parsed audio payload and timing breakdown on success", async () => {
    const fakeResult = {
      audioBase64: "UklGRg==",
      mimeType: "audio/wav" as const,
      extension: "wav" as const,
      byteLength: 44,
      durationMs: 2500,
      sampleRate: 24000,
      modelLoadMs: 1200,
      synthesisMs: 1800,
      generationDurationMs: 3000,
      lineCount: 2,
      voice: "am_michael",
      speed: 1.15,
    };

    const runner = vi.fn(async () => ({
      stdout: JSON.stringify({ ok: true, data: fakeResult }),
      stderr: "",
      exitCode: 0,
    }));

    const result = await generateKokoroSpeech(
      { text: "Line one.\nLine two.", voice: "am_michael", speed: 1.15 },
      { runner, existsSyncFn: () => true },
    );

    expect(result).toEqual(fakeResult);
    expect(runner).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: {
          text: "Line one.\nLine two.",
          voice: "am_michael",
          speed: 1.15,
          gapSec: 0.06,
        },
      }),
    );
  });

  it("maps malformed stdout or runner failure to KokoroTtsError", async () => {
    const runner = vi.fn(async () => ({
      stdout: "not-json",
      stderr: "ONNX runtime crashed",
      exitCode: 1,
    }));

    await expect(
      generateKokoroSpeech(
        { text: "Test line" },
        { runner, existsSyncFn: () => true },
      ),
    ).rejects.toBeInstanceOf(KokoroTtsError);
  });
});
