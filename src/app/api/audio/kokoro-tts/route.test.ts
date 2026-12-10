import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/access-control/route-guards", () => ({
  applyDemoRateLimit: vi.fn(() => null),
}));

vi.mock("@/lib/multilingual-audio/kokoro-tts", async () => {
  const actual = await vi.importActual<
    typeof import("@/lib/multilingual-audio/kokoro-tts")
  >("@/lib/multilingual-audio/kokoro-tts");
  return {
    ...actual,
    generateKokoroSpeech: vi.fn(),
  };
});

import { POST } from "./route";
import {
  generateKokoroSpeech,
  KokoroTtsError,
} from "@/lib/multilingual-audio/kokoro-tts";

describe("POST /api/audio/kokoro-tts", () => {
  it("returns 200 with synthesized wav data", async () => {
    vi.mocked(generateKokoroSpeech).mockResolvedValueOnce({
      audioBase64: "UklGRg==",
      mimeType: "audio/wav",
      extension: "wav",
      byteLength: 44,
      durationMs: 2800,
      sampleRate: 24000,
      modelLoadMs: 900,
      synthesisMs: 1100,
      generationDurationMs: 2000,
      lineCount: 1,
      voice: "am_michael",
      speed: 1.15,
    });

    const req = new Request("http://localhost:3000/api/audio/kokoro-tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: "From August to January, it belongs to France.",
        voice: "am_michael",
        speed: 1.15,
      }),
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.voice).toBe("am_michael");
  });

  it("returns 400 when KokoroTtsError validation fails", async () => {
    vi.mocked(generateKokoroSpeech).mockRejectedValueOnce(
      new KokoroTtsError({
        errorCode: "KOKORO_TTS_EMPTY_TEXT",
        message: "Synthesis text is required.",
        category: "validation",
        status: 400,
      }),
    );

    const req = new Request("http://localhost:3000/api/audio/kokoro-tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "" }),
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.errorCode).toBe("KOKORO_TTS_EMPTY_TEXT");
  });
});
