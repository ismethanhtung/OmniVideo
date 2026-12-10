import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  BENCHMARK_SCRIPT_PRESETS,
  computeRealtimeFactor,
  formatSeconds,
  pickDefaultZeroTtsVoice,
  speedToPiperLengthScale,
} from "./voice-benchmark-helpers";

describe("voice-benchmark-sandbox", () => {
  it("pre-fills EP2 shots 3-14 with all 12 expected lines", () => {
    const lines = BENCHMARK_SCRIPT_PRESETS.ep2_shots_3_14.text
      .split("\n")
      .filter(Boolean);
    expect(lines).toHaveLength(12);
    expect(lines[0]).toBe("From August to January, it belongs to France.");
    expect(lines[11]).toBe(
      "Inside a giant tent, the two kings signed the Treaty of the Pyrenees.",
    );
  });

  it("selects voice 2 (2.zip) by default when available", () => {
    const voices = [
      { id: "maichi", name: "Mai Chi", isPreset: true },
      {
        id: "custom_1_zip",
        name: "1 (ZIP)",
        isPreset: false,
        filePath: "/repo/public/clone /1.zip",
      },
      {
        id: "custom_2_zip",
        name: "2 (ZIP)",
        isPreset: false,
        filePath: "/repo/public/clone /2.zip",
      },
    ];
    expect(pickDefaultZeroTtsVoice(voices)).toBe("custom_2_zip");
  });

  it("falls back to first custom voice then preset when 2.zip is absent", () => {
    expect(
      pickDefaultZeroTtsVoice([
        { id: "maichi", name: "Mai Chi", isPreset: true },
        { id: "custom_1_zip", name: "1 (ZIP)", isPreset: false },
      ]),
    ).toBe("custom_1_zip");

    expect(
      pickDefaultZeroTtsVoice([
        { id: "maichi", name: "Mai Chi", isPreset: true },
      ]),
    ).toBe("maichi");
  });

  it("converts speed to Piper lengthScale and formats metrics accurately", () => {
    expect(speedToPiperLengthScale(1.15)).toBe(0.87);
    expect(speedToPiperLengthScale(1.0)).toBe(1);
    expect(speedToPiperLengthScale(0)).toBe(1);
    expect(formatSeconds(12340)).toBe("12.34s");
    expect(computeRealtimeFactor(40000, 10000)).toBe(4);
    expect(computeRealtimeFactor(null, 10000)).toBeNull();
    expect(computeRealtimeFactor(40000, 0)).toBeNull();
  });

  it("mounts VoiceBenchmarkSandbox inside Feature Sandbox panel without server-only imports", () => {
    const panelSource = fs.readFileSync(
      path.join(
        process.cwd(),
        "src",
        "features",
        "audio",
        "piper-tts-sandbox-panel.tsx",
      ),
      "utf8",
    );
    const sandboxSource = fs.readFileSync(
      path.join(
        process.cwd(),
        "src",
        "features",
        "audio",
        "voice-benchmark-sandbox.tsx",
      ),
      "utf8",
    );
    expect(panelSource).toContain("VoiceBenchmarkSandbox");
    expect(sandboxSource).not.toContain("@/lib/multilingual-audio/kokoro-tts");
  });
});
