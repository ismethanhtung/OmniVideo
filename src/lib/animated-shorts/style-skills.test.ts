import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  deleteAnimatedShortStyleSkill,
  isValidStyleSkillId,
  listAnimatedShortStyleSkills,
  resolveStyleSkillAssetPath,
  resolveStyleSkillPreviewPath,
} from "./style-skills";

describe("animated-shorts style-skills", () => {
  it("validates style skill IDs and rejects traversal or non-video-style IDs", () => {
    expect(isValidStyleSkillId("video-style-hybrid-25d")).toBe(true);
    expect(isValidStyleSkillId("video-style-3d-toon")).toBe(true);
    expect(isValidStyleSkillId("../etc/passwd")).toBe(false);
    expect(isValidStyleSkillId("other-skill")).toBe(false);
  });

  it("discovers video-style-hybrid-25d, video-style-3d-toon, and video-style-chibi-doodle from .agents/skills", () => {
    const skills = listAnimatedShortStyleSkills();
    const ids = skills.map((s) => s.id);
    expect(ids).toContain("video-style-hybrid-25d");
    expect(ids).toContain("video-style-3d-toon");
    expect(ids).toContain("video-style-chibi-doodle");
    expect(ids).toContain("video-style-vector-cinema");
    expect(ids).toContain("video-style-reachmora-2d");

    const hybrid = skills.find((s) => s.id === "video-style-hybrid-25d")!;
    expect(hybrid.sampleEpisodeId).toBe("ep4");
    expect(hybrid.hasPreview).toBe(true);
    expect(hybrid.previewUrl).toBe(
      "/api/animated-shorts/styles/video-style-hybrid-25d/preview",
    );
    expect(hybrid.skillMarkdown).toContain("video-style-hybrid-25d");

    const toon = skills.find((s) => s.id === "video-style-3d-toon")!;
    expect(toon.sampleEpisodeId).toBe("ep3");
    expect(toon.hasPreview).toBe(true);

    const chibi = skills.find((s) => s.id === "video-style-chibi-doodle")!;
    expect(chibi.sampleEpisodeId).toBe("ep6");
    expect(chibi.hasPreview).toBe(true);
    expect(chibi.skillMarkdown).toContain("HandDrawnDefs");
    expect(chibi.assets.length).toBeGreaterThan(0);
    expect(chibi.assets[0]?.file).toBe("chibi-girl-sheet.svg");

    const assetPath = resolveStyleSkillAssetPath(
      "video-style-chibi-doodle",
      "chibi-girl-sheet.svg",
    );
    expect(assetPath?.contentType).toBe("image/svg+xml");
    expect(resolveStyleSkillAssetPath("video-style-chibi-doodle", "../SKILL.md")).toBeNull();

    const vectorCinema = skills.find((s) => s.id === "video-style-vector-cinema")!;
    expect(vectorCinema.sampleEpisodeId).toBe("ep7");
    expect(vectorCinema.hasPreview).toBe(true);
    expect(vectorCinema.skillMarkdown).toContain("VectorCharacter");
    expect(vectorCinema.assets.map((a) => a.file)).toEqual([
      "protagonist-sheet.svg",
      "teleport-pod-sheet.svg",
    ]);
    expect(
      resolveStyleSkillAssetPath("video-style-vector-cinema", "protagonist-sheet.svg")?.contentType,
    ).toBe("image/svg+xml");

    const reachmora = skills.find((s) => s.id === "video-style-reachmora-2d")!;
    expect(reachmora.sampleEpisodeId).toBe("ep8");
    expect(reachmora.hasPreview).toBe(true);
    expect(reachmora.skillMarkdown).toContain("ReachMoraPuppet");
    expect(reachmora.assets.map((a) => a.file)).toEqual([
      "puppet-sheet.svg",
      "graphics-sheet.svg",
    ]);
    expect(
      resolveStyleSkillAssetPath("video-style-reachmora-2d", "puppet-sheet.svg")?.contentType,
    ).toBe("image/svg+xml");
  });

  it("resolves preview paths safely and returns null for invalid IDs", () => {
    const p = resolveStyleSkillPreviewPath("video-style-hybrid-25d");
    expect(p).not.toBeNull();
    expect(p?.contentType).toBe("image/jpeg");

    expect(resolveStyleSkillPreviewPath("../secret")).toBeNull();
    expect(resolveStyleSkillPreviewPath("video-style-nonexistent")).toBeNull();
  });

  it("deletes a style skill safely in an isolated workspace without touching siblings", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omnivideo-skills-"));
    try {
      const skillA = path.join(tmpDir, ".agents", "skills", "video-style-demo-a");
      const skillB = path.join(tmpDir, ".agents", "skills", "video-style-demo-b");
      fs.mkdirSync(skillA, { recursive: true });
      fs.mkdirSync(skillB, { recursive: true });
      fs.writeFileSync(path.join(skillA, "SKILL.md"), "# A", "utf8");
      fs.writeFileSync(path.join(skillB, "SKILL.md"), "# B", "utf8");

      const deleted = deleteAnimatedShortStyleSkill("video-style-demo-a", tmpDir);
      expect(deleted).toEqual({
        deleted: true,
        removedPath: ".agents/skills/video-style-demo-a",
      });
      expect(fs.existsSync(skillA)).toBe(false);
      expect(fs.existsSync(skillB)).toBe(true);

      expect(deleteAnimatedShortStyleSkill("../escape", tmpDir)).toBeNull();
      expect(deleteAnimatedShortStyleSkill("video-style-missing", tmpDir)).toBeNull();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
