import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  deleteAnimatedShortEpisode,
  getAnimatedShortEpisode,
  isValidEpisodeId,
  listAnimatedShortsEpisodes,
  resolveAnimatedShortMediaPath,
  resolveAnimatedShortPreviewSheetPath,
  resolveAnimatedShortThumbnailPath,
  stripEpisodeFromRootTsx,
  updateAnimatedShortEpisode,
} from "./repository";

describe("animated-shorts repository", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omnivideo-as-"));
    const epDir = path.join(tmpDir, "animated-shorts", "episodes", "ep1");
    const pubDir = path.join(tmpDir, "animated-shorts", "public", "ep1");
    const outDir = path.join(epDir, "out");
    const stillsDir = path.join(epDir, "stills");
    fs.mkdirSync(outDir, { recursive: true });
    fs.mkdirSync(stillsDir, { recursive: true });
    fs.mkdirSync(pubDir, { recursive: true });

    fs.writeFileSync(path.join(epDir, "story.md"), "# Episode 1: Demo\nHello.", "utf8");
    fs.writeFileSync(
      path.join(epDir, "shots.json"),
      JSON.stringify([{ id: "s01", text: "Hello world" }]),
      "utf8",
    );
    fs.writeFileSync(
      path.join(epDir, "timing.json"),
      JSON.stringify({
        voice: "zerotts:1.zip",
        speed: 1.2,
        total: 2.0,
        shots: [{ id: "s01", start: 0, end: 2.0 }],
      }),
      "utf8",
    );
    fs.writeFileSync(path.join(outDir, "episode_1.mp4"), "fake-mp4", "utf8");
    fs.writeFileSync(path.join(pubDir, "voice.wav"), "fake-wav", "utf8");
    fs.writeFileSync(path.join(stillsDir, "s01.png"), "fake-png", "utf8");
    fs.writeFileSync(path.join(stillsDir, "preview_sheet_1.png"), "sheet-1", "utf8");
    fs.writeFileSync(path.join(stillsDir, "preview_sheet_2.png"), "sheet-2", "utf8");
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("validates episode IDs safely", () => {
    expect(isValidEpisodeId("ep1")).toBe(true);
    expect(isValidEpisodeId("ep2_long-v1")).toBe(true);
    expect(isValidEpisodeId("../etc")).toBe(false);
    expect(isValidEpisodeId("ep1/out")).toBe(false);
  });

  it("normalizes string shot IDs (s01 -> 1) and counts 12-scene preview sheets", () => {
    const list = listAnimatedShortsEpisodes(tmpDir);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({
      id: "ep1",
      title: "Episode 1: Demo",
      hasVideo: true,
      hasVoice: true,
      hasMix: false,
      stillShotIds: [1],
      previewSheetCount: 2,
      shotCount: 1,
      totalSeconds: 2.0,
      wordCount: 2,
      wordsPerSec: 1,
    });
    expect(list[0]?.shots[0]?.id).toBe(1);
    expect(list[0]?.timing?.shots[0]?.id).toBe(1);

    expect(resolveAnimatedShortPreviewSheetPath("ep1", 1, tmpDir)).toContain(
      "preview_sheet_1.png",
    );
    expect(resolveAnimatedShortPreviewSheetPath("ep1", 3, tmpDir)).toBeNull();
    expect(resolveAnimatedShortPreviewSheetPath("../ep1", 1, tmpDir)).toBeNull();
  });

  it("updates story and shots while preserving original rawId format in shots.json", () => {
    const orig = getAnimatedShortEpisode("ep1", tmpDir)!;
    const updated = updateAnimatedShortEpisode(
      "ep1",
      {
        story: "# Episode 1: Updated\nNew line.",
        shots: [{ ...orig.shots[0]!, text: "New line here", say: "New line here" }],
      },
      tmpDir,
    );
    expect(updated?.title).toBe("Episode 1: Updated");
    expect(updated?.shots[0]?.text).toBe("New line here");

    const rawOnDisk = JSON.parse(
      fs.readFileSync(
        path.join(tmpDir, "animated-shorts", "episodes", "ep1", "shots.json"),
        "utf8",
      ),
    );
    expect(rawOnDisk[0].id).toBe("s01");
  });

  it("resolves video and voice media paths and prefers master MP4 over draft", () => {
    const outDir = path.join(tmpDir, "animated-shorts", "episodes", "ep1", "out");
    fs.writeFileSync(path.join(outDir, "episode_1_draft.mp4"), "draft", "utf8");

    const video = resolveAnimatedShortMediaPath("ep1", "video", tmpDir);
    const voice = resolveAnimatedShortMediaPath("ep1", "voice", tmpDir);
    const mix = resolveAnimatedShortMediaPath("ep1", "mix", tmpDir);

    expect(video?.contentType).toBe("video/mp4");
    expect(video?.filePath.endsWith("episode_1.mp4")).toBe(true);
    expect(voice?.contentType).toBe("audio/wav");
    expect(mix).toBeNull();
  });

  it("strips ALL compositions (including ShortNFast & ShortNMaster15) and multi-file imports from Root.tsx without touching ShortN0", () => {
    const sampleRoot = [
      'import { Episode2, StillsSequence2 } from "./ep2/Episode";',
      'import { totalFrames2 } from "./ep2/spans";',
      'import { Episode20, StillsSequence20, totalFrames20 } from "./ep20/Episode";',
      "export const Root = () => (",
      "  <>",
      '    <Composition id="Short2" component={Episode2} durationInFrames={totalFrames2(30)} />',
      '    <Composition id="Short2Fast" component={Episode2} durationInFrames={totalFrames2(15)} />',
      '    <Composition id="Short2Master15" component={Episode2} durationInFrames={totalFrames2(15)} />',
      '    <Composition id="Stills2" component={StillsSequence2} />',
      '    <Composition id="Short20" component={Episode20} durationInFrames={totalFrames20(30)} />',
      '    <Composition id="Stills20" component={StillsSequence20} />',
      "  </>",
      ");",
    ].join("\n");

    const cleaned = stripEpisodeFromRootTsx(sampleRoot, "ep2");
    expect(cleaned).not.toContain("./ep2/");
    expect(cleaned).not.toContain("Episode2}");
    expect(cleaned).not.toContain("totalFrames2(");
    expect(cleaned).not.toContain('id="Short2"');
    expect(cleaned).not.toContain('id="Short2Fast"');
    expect(cleaned).not.toContain('id="Short2Master15"');
    expect(cleaned).not.toContain('id="Stills2"');
    // Sibling ep20 must remain 100% untouched!
    expect(cleaned).toContain("./ep20/Episode");
    expect(cleaned).toContain('id="Short20"');
    expect(cleaned).toContain('id="Stills20"');
  });

  it("cleanly deletes all episode files, media, code, bundle, and Root.tsx entry without affecting other episodes", () => {
    const root = path.join(tmpDir, "animated-shorts");
    fs.mkdirSync(path.join(root, "episodes", "ep2"), { recursive: true });
    fs.mkdirSync(path.join(root, "public", "ep2"), { recursive: true });
    fs.mkdirSync(path.join(root, "src", "ep2"), { recursive: true });
    fs.mkdirSync(path.join(root, "src", "ep1"), { recursive: true });
    fs.mkdirSync(path.join(root, "out", "bundle_ep2"), { recursive: true });

    fs.writeFileSync(path.join(root, "episodes", "ep2", "shots.json"), "[]", "utf8");
    fs.writeFileSync(path.join(root, "public", "ep2", "voice.wav"), "wav", "utf8");
    fs.writeFileSync(path.join(root, "src", "ep2", "Episode.tsx"), "export {};", "utf8");
    fs.writeFileSync(
      path.join(root, "src", "Root.tsx"),
      [
        'import { Episode } from "./ep1/Episode";',
        'import { Episode2 } from "./ep2/Episode";',
        '<Composition id="Short" component={Episode} />',
        '<Composition id="Short2" component={Episode2} />',
        '<Composition id="Short2Master15" component={Episode2} />',
      ].join("\n"),
      "utf8",
    );

    const res = deleteAnimatedShortEpisode("ep2", tmpDir);
    expect(res?.deleted).toBe(true);
    expect(res?.rootUpdated).toBe(true);
    expect(fs.existsSync(path.join(root, "episodes", "ep2"))).toBe(false);
    expect(fs.existsSync(path.join(root, "public", "ep2"))).toBe(false);
    expect(fs.existsSync(path.join(root, "src", "ep2"))).toBe(false);
    expect(fs.existsSync(path.join(root, "out", "bundle_ep2"))).toBe(false);

    const updatedRoot = fs.readFileSync(path.join(root, "src", "Root.tsx"), "utf8");
    expect(updatedRoot).toContain('id="Short"');
    expect(updatedRoot).not.toContain("Short2");
    expect(deleteAnimatedShortEpisode("../etc", tmpDir)).toBeNull();
  });

  it("reads episode thumbnails with manifest style metadata and rejects traversal", () => {
    const ep = getAnimatedShortEpisode("ep49");
    expect(ep).not.toBeNull();
    expect(ep?.thumbnails.length).toBeGreaterThanOrEqual(10);
    expect(ep?.thumbnails[0]?.styleId).toBe("S01");
    expect(ep?.thumbnails[0]?.styleName).toContain("S01");
    expect(ep?.youtubeTitles.length).toBe(10);
    expect(ep?.youtubeDescriptions.length).toBe(10);

    const resolved = resolveAnimatedShortThumbnailPath("ep49", "S01_bilibili_noir.png");
    expect(resolved?.contentType).toBe("image/png");
    expect(resolveAnimatedShortThumbnailPath("ep49", "../secret.png")).toBeNull();
    expect(resolveAnimatedShortThumbnailPath("ep49", "bad.sh")).toBeNull();
  });

  it("enforces 100% episode isolation across the real workspace (zero ../ep* imports & safe Root.tsx removal for every episode)", () => {
    const srcRoot = path.join(process.cwd(), "animated-shorts", "src");
    const crossEpisodeImports: string[] = [];

    for (const entry of fs.readdirSync(srcRoot, { withFileTypes: true })) {
      if (!entry.isDirectory() || !/^ep\d+/i.test(entry.name)) continue;
      const epDir = path.join(srcRoot, entry.name);
      for (const fileName of fs.readdirSync(epDir)) {
        if (!/\.(ts|tsx)$/.test(fileName)) continue;
        const source = fs.readFileSync(path.join(epDir, fileName), "utf8");
        for (const m of source.matchAll(/from\s+["']([^"']+)["']/g)) {
          const spec = m[1] || "";
          if (/^\.\.\/ep\d+/i.test(spec)) {
            crossEpisodeImports.push(`${entry.name}/${fileName} -> ${spec}`);
          }
        }
      }
    }
    expect(crossEpisodeImports).toEqual([]);

    const rootSource = fs.readFileSync(path.join(srcRoot, "Root.tsx"), "utf8");
    const importedEps = new Set<string>();
    for (const m of rootSource.matchAll(/from\s+["']\.\/(ep\d+)\//g)) {
      if (m[1]) importedEps.add(m[1]);
    }
    for (const epId of importedEps) {
      const n = epId.replace(/^ep/i, "");
      const stripped = stripEpisodeFromRootTsx(rootSource, epId);
      expect(stripped).not.toContain(`./${epId}/`);
      expect(
        new RegExp(`\\b(?:Episode|ShotStill|StillsSequence|totalFrames|stillsCount)${n}\\b`).test(
          stripped,
        ),
      ).toBe(false);
    }
  });
});
