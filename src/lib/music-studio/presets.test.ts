import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  isValidMusicFileName,
  MUSIC_STUDIO_PRESETS,
} from "./presets";

describe("music-studio presets", () => {
  it("provides 5 distinct violin-led Chinese youth pop presets inspired by 1.mp3", () => {
    expect(MUSIC_STUDIO_PRESETS.length).toBe(5);
    const ids = new Set(MUSIC_STUDIO_PRESETS.map((p) => p.id));
    expect(ids.size).toBe(5);
  });

  it("keeps every TypeScript preset ID in sync with scripts/generate-music-track.py", () => {
    const pyScript = fs.readFileSync(
      path.join(process.cwd(), "scripts", "generate-music-track.py"),
      "utf8",
    );
    for (const preset of MUSIC_STUDIO_PRESETS) {
      expect(pyScript).toContain(`"${preset.id}":`);
    }
  });

  it("validates audio filenames strictly and rejects path traversal", () => {
    expect(isValidMusicFileName("china-youth-violin-pop_180s_s42.mp3")).toBe(true);
    expect(isValidMusicFileName("1.mp3")).toBe(true);
    expect(isValidMusicFileName("../secret.mp3")).toBe(false);
    expect(isValidMusicFileName("bad.exe")).toBe(false);
  });
});
