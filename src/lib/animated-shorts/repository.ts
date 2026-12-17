import fs from "node:fs";
import path from "node:path";

export type AnimatedShortShot = {
  id: number;
  rawId?: number | string;
  text: string;
  say?: string;
};

export type AnimatedShortWordTiming = {
  w: string;
  start: number;
  end: number;
};

export type AnimatedShortShotTiming = {
  id: number;
  start: number;
  end: number;
  words?: AnimatedShortWordTiming[];
};

export type AnimatedShortTiming = {
  voice?: string;
  speed?: number;
  total: number;
  shots: AnimatedShortShotTiming[];
};

export type AnimatedShortSound = {
  bpm?: number;
  key?: string;
  music?: number;
  amb?: Record<string, string>;
  sfx?: Array<{
    shot: number;
    at: number;
    type: string;
    gain?: number;
  }>;
};

export type AnimatedShortActionMetric = {
  durationMs: number;
  updatedAt: string;
  detail?: string;
};

export type AnimatedShortMetrics = Partial<
  Record<"voice" | "sound" | "stills" | "render", AnimatedShortActionMetric>
>;

export type AnimatedShortThumbnailItem = {
  fileName: string;
  styleId: string;
  styleName: string;
  vibe: string;
  styleSpec: string;
  headline: string;
  sourceShots?: number[];
};

export type AnimatedShortYoutubeTitleItem = {
  id: string;
  angle: string;
  title: string;
};

export type AnimatedShortYoutubeDescriptionItem = {
  id: string;
  angle: string;
  description: string;
};

export type AnimatedShortEpisode = {
  id: string;
  title: string;
  story: string;
  shots: AnimatedShortShot[];
  timing: AnimatedShortTiming | null;
  sound: AnimatedShortSound | null;
  upload: string;
  metrics: AnimatedShortMetrics;
  videoFiles: string[];
  hasVideo: boolean;
  hasVoice: boolean;
  hasMix: boolean;
  hasBed: boolean;
  stillShotIds: number[];
  previewSheetCount: number;
  thumbnails: AnimatedShortThumbnailItem[];
  youtubeTitles: AnimatedShortYoutubeTitleItem[];
  youtubeDescriptions: AnimatedShortYoutubeDescriptionItem[];
  shotCount: number;
  totalSeconds: number;
  wordCount: number;
  wordsPerSec: number;
};

const SAFE_EPISODE_ID = /^[a-zA-Z0-9_-]+$/;

export function isValidEpisodeId(id: string): boolean {
  return SAFE_EPISODE_ID.test(id);
}

export function getAnimatedShortsRoot(baseDir = process.cwd()): string {
  return path.join(baseDir, "animated-shorts");
}

function readTextSafe(filePath: string): string {
  try {
    return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
  } catch {
    return "";
  }
}

function readJsonSafe<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch {
    return null;
  }
}

function parseNumericShotId(rawId: unknown, fallback: number): number {
  if (typeof rawId === "number" && Number.isInteger(rawId) && rawId > 0) {
    return rawId;
  }
  if (typeof rawId === "string") {
    const m = rawId.match(/(\d+)/);
    if (m) {
      const parsed = Number.parseInt(m[1] || "", 10);
      if (Number.isInteger(parsed) && parsed > 0) return parsed;
    }
  }
  return fallback;
}

function extractTitle(id: string, story: string, upload: string): string {
  const storyHeading = story.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (storyHeading) return storyHeading;
  const uploadHeading = upload.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (uploadHeading) return uploadHeading;
  return id;
}

export function getAnimatedShortEpisode(
  id: string,
  baseDir = process.cwd(),
): AnimatedShortEpisode | null {
  if (!isValidEpisodeId(id)) return null;

  const root = getAnimatedShortsRoot(baseDir);
  const epDir = path.join(root, "episodes", id);
  if (!fs.existsSync(epDir) || !fs.statSync(epDir).isDirectory()) {
    return null;
  }

  const publicDir = path.join(root, "public", id);
  const outDir = path.join(epDir, "out");

  const story = readTextSafe(path.join(epDir, "story.md"));
  const upload = readTextSafe(path.join(epDir, "upload.md"));
  const rawShots =
    readJsonSafe<Array<{ id?: number | string; text?: string; say?: string }>>(
      path.join(epDir, "shots.json"),
    ) ?? [];
  const shots: AnimatedShortShot[] = rawShots.map((s, idx) => ({
    id: parseNumericShotId(s.id, idx + 1),
    ...(s.id !== undefined ? { rawId: s.id } : {}),
    text: String(s.text ?? ""),
    ...(typeof s.say === "string" ? { say: s.say } : {}),
  }));

  const rawTiming = readJsonSafe<{
    voice?: string;
    speed?: number;
    total?: number;
    shots?: Array<{
      id?: number | string;
      start?: number;
      end?: number;
      words?: AnimatedShortWordTiming[];
    }>;
  }>(path.join(epDir, "timing.json"));

  const timing: AnimatedShortTiming | null = rawTiming
    ? {
        ...(rawTiming.voice ? { voice: rawTiming.voice } : {}),
        ...(typeof rawTiming.speed === "number" ? { speed: rawTiming.speed } : {}),
        total: Number(rawTiming.total ?? 0),
        shots: Array.isArray(rawTiming.shots)
          ? rawTiming.shots.map((ts, idx) => ({
              id: parseNumericShotId(ts.id, idx + 1),
              start: Number(ts.start ?? 0),
              end: Number(ts.end ?? 0),
              ...(Array.isArray(ts.words) ? { words: ts.words } : {}),
            }))
          : [],
      }
    : null;

  const sound = readJsonSafe<AnimatedShortSound>(path.join(epDir, "sound.json"));
  const metrics =
    readJsonSafe<AnimatedShortMetrics>(path.join(epDir, "metrics.json")) ?? {};

  let videoFiles: string[] = [];
  if (fs.existsSync(outDir) && fs.statSync(outDir).isDirectory()) {
    videoFiles = fs
      .readdirSync(outDir)
      .filter((f) => f.toLowerCase().endsWith(".mp4"))
      .sort();
  }

  const hasVoice = fs.existsSync(path.join(publicDir, "voice.wav"));
  const hasMix = fs.existsSync(path.join(publicDir, "mix.wav"));
  const hasBed = fs.existsSync(path.join(publicDir, "bed.wav"));

  const stillsDir = path.join(epDir, "stills");
  const stillShotIds: number[] = [];
  let previewSheetCount = 0;

  if (fs.existsSync(stillsDir) && fs.statSync(stillsDir).isDirectory()) {
    for (const f of fs.readdirSync(stillsDir)) {
      const sheetMatch = f.match(/^preview_sheet_(\d+)\.png$/i);
      if (sheetMatch) {
        const idx = Number.parseInt(sheetMatch[1] || "0", 10);
        if (idx > previewSheetCount) previewSheetCount = idx;
        continue;
      }
      const m = f.match(/^s0*(\d+)\.png$/i);
      if (m) {
        const sid = Number.parseInt(m[1] || "", 10);
        if (Number.isFinite(sid) && sid > 0 && !stillShotIds.includes(sid)) {
          stillShotIds.push(sid);
        }
        continue;
      }
      const elemMatch = f.match(/^element-0*(\d+)\.png$/i);
      if (elemMatch) {
        const sid = Number.parseInt(elemMatch[1] || "0", 10) + 1;
        if (Number.isFinite(sid) && sid > 0 && !stillShotIds.includes(sid)) {
          stillShotIds.push(sid);
        }
      }
    }
    stillShotIds.sort((a, b) => a - b);
  }

  const thumbnailsDir = path.join(epDir, "thumbnails");
  const thumbnails: AnimatedShortThumbnailItem[] = [];
  let youtubeTitles: AnimatedShortYoutubeTitleItem[] = [];
  let youtubeDescriptions: AnimatedShortYoutubeDescriptionItem[] = [];
  if (fs.existsSync(thumbnailsDir) && fs.statSync(thumbnailsDir).isDirectory()) {
    const manifest = readJsonSafe<{
      items?: AnimatedShortThumbnailItem[];
      youtubeTitles?: AnimatedShortYoutubeTitleItem[];
      youtubeDescriptions?: AnimatedShortYoutubeDescriptionItem[];
    }>(path.join(thumbnailsDir, "manifest.json"));
    if (Array.isArray(manifest?.youtubeTitles)) {
      youtubeTitles = manifest.youtubeTitles;
    }
    if (Array.isArray(manifest?.youtubeDescriptions)) {
      youtubeDescriptions = manifest.youtubeDescriptions;
    }
    const byFile = new Map<string, AnimatedShortThumbnailItem>();
    for (const item of manifest?.items ?? []) {
      if (item && typeof item.fileName === "string") {
        byFile.set(item.fileName, item);
      }
    }
    const imageFiles = fs
      .readdirSync(thumbnailsDir)
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort();
    for (const fileName of imageFiles) {
      const meta = byFile.get(fileName);
      if (meta) {
        thumbnails.push(meta);
      } else {
        const stem = fileName.replace(/\.(png|jpe?g|webp)$/i, "");
        thumbnails.push({
          fileName,
          styleId: stem.split("_")[0] || stem,
          styleName: stem,
          vibe: "Custom Thumbnail",
          styleSpec: "",
          headline: "",
        });
      }
    }
  }

  const totalSeconds = timing?.total ?? 0;
  const wordCount = shots.reduce(
    (sum, s) => sum + s.text.trim().split(/\s+/).filter(Boolean).length,
    0,
  );
  const wordsPerSec =
    totalSeconds > 0 ? Number((wordCount / totalSeconds).toFixed(2)) : 0;

  return {
    id,
    title: extractTitle(id, story, upload),
    story,
    shots,
    timing,
    sound,
    upload,
    metrics,
    videoFiles,
    hasVideo: videoFiles.length > 0,
    hasVoice,
    hasMix,
    hasBed,
    stillShotIds,
    previewSheetCount,
    thumbnails,
    youtubeTitles,
    youtubeDescriptions,
    shotCount: shots.length,
    totalSeconds,
    wordCount,
    wordsPerSec,
  };
}

export function listAnimatedShortsEpisodes(
  baseDir = process.cwd(),
): AnimatedShortEpisode[] {
  const episodesDir = path.join(getAnimatedShortsRoot(baseDir), "episodes");
  if (!fs.existsSync(episodesDir)) return [];

  const entries = fs
    .readdirSync(episodesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && isValidEpisodeId(e.name))
    .map((e) => e.name)
    .sort((a, b) => {
      const na = Number.parseInt(a.replace(/\D+/g, "") || "0", 10);
      const nb = Number.parseInt(b.replace(/\D+/g, "") || "0", 10);
      if (na !== nb) return na - nb;
      return a.localeCompare(b);
    });

  const items: AnimatedShortEpisode[] = [];
  for (const id of entries) {
    const ep = getAnimatedShortEpisode(id, baseDir);
    if (ep) items.push(ep);
  }
  return items;
}

export type EpisodePatchPayload = {
  story?: string;
  shots?: AnimatedShortShot[];
  sound?: AnimatedShortSound;
  upload?: string;
};

export function updateAnimatedShortEpisode(
  id: string,
  patch: EpisodePatchPayload,
  baseDir = process.cwd(),
): AnimatedShortEpisode | null {
  if (!isValidEpisodeId(id)) return null;
  const epDir = path.join(getAnimatedShortsRoot(baseDir), "episodes", id);
  if (!fs.existsSync(epDir)) return null;

  if (typeof patch.story === "string") {
    fs.writeFileSync(path.join(epDir, "story.md"), patch.story, "utf8");
  }
  if (Array.isArray(patch.shots)) {
    const serialized = patch.shots.map((s) => {
      const preservedId = s.rawId !== undefined ? s.rawId : s.id;
      return {
        id: preservedId,
        text: s.text,
        ...(s.say ? { say: s.say } : {}),
      };
    });
    fs.writeFileSync(
      path.join(epDir, "shots.json"),
      JSON.stringify(serialized, null, 1),
      "utf8",
    );
  }
  if (patch.sound && typeof patch.sound === "object") {
    fs.writeFileSync(
      path.join(epDir, "sound.json"),
      JSON.stringify(patch.sound, null, 2),
      "utf8",
    );
  }
  if (typeof patch.upload === "string") {
    fs.writeFileSync(path.join(epDir, "upload.md"), patch.upload, "utf8");
  }

  return getAnimatedShortEpisode(id, baseDir);
}

export type AnimatedShortMediaType = "video" | "voice" | "mix" | "bed";

export function resolveAnimatedShortMediaPath(
  id: string,
  type: AnimatedShortMediaType,
  baseDir = process.cwd(),
): { filePath: string; contentType: string } | null {
  if (!isValidEpisodeId(id)) return null;
  const root = getAnimatedShortsRoot(baseDir);

  if (type === "video") {
    const outDir = path.join(root, "episodes", id, "out");
    if (!fs.existsSync(outDir)) return null;
    const mp4s = fs
      .readdirSync(outDir)
      .filter((f) => f.toLowerCase().endsWith(".mp4"))
      .sort((a, b) => {
        // Prefer 1080p / master video over draft when both exist
        const aDraft = /draft/i.test(a) ? 1 : 0;
        const bDraft = /draft/i.test(b) ? 1 : 0;
        if (aDraft !== bDraft) return aDraft - bDraft;
        return a.localeCompare(b);
      });
    const mp4 = mp4s[0];
    if (!mp4) return null;
    return {
      filePath: path.join(outDir, mp4),
      contentType: "video/mp4",
    };
  }

  const audioMap: Record<Exclude<AnimatedShortMediaType, "video">, string> = {
    voice: path.join(root, "public", id, "voice.wav"),
    mix: path.join(root, "public", id, "mix.wav"),
    bed: path.join(root, "public", id, "bed.wav"),
  };

  const filePath = audioMap[type];
  if (!filePath || !fs.existsSync(filePath)) return null;
  return {
    filePath,
    contentType: "audio/wav",
  };
}

export function resolveAnimatedShortStillPath(
  id: string,
  shotId: number,
  baseDir = process.cwd(),
): string | null {
  if (!isValidEpisodeId(id) || !Number.isInteger(shotId) || shotId <= 0) {
    return null;
  }
  const stillsDir = path.join(getAnimatedShortsRoot(baseDir), "episodes", id, "stills");
  const zeroIdx = shotId - 1;
  const candidates = [
    path.join(stillsDir, `s${String(shotId).padStart(2, "0")}.png`),
    path.join(stillsDir, `s${shotId}.png`),
    path.join(stillsDir, `element-${String(zeroIdx).padStart(2, "0")}.png`),
    path.join(stillsDir, `element-${zeroIdx}.png`),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

export function resolveAnimatedShortPreviewSheetPath(
  id: string,
  sheetIndex: number,
  baseDir = process.cwd(),
): string | null {
  if (!isValidEpisodeId(id) || !Number.isInteger(sheetIndex) || sheetIndex <= 0) {
    return null;
  }
  const p = path.join(
    getAnimatedShortsRoot(baseDir),
    "episodes",
    id,
    "stills",
    `preview_sheet_${sheetIndex}.png`,
  );
  return fs.existsSync(p) ? p : null;
}

export function resolveAnimatedShortThumbnailPath(
  id: string,
  fileName: string,
  baseDir = process.cwd(),
): { filePath: string; contentType: string } | null {
  if (
    !isValidEpisodeId(id) ||
    !/^[a-zA-Z0-9._-]+\.(png|jpe?g|webp)$/i.test(fileName) ||
    fileName.includes("..")
  ) {
    return null;
  }
  const p = path.join(
    getAnimatedShortsRoot(baseDir),
    "episodes",
    id,
    "thumbnails",
    fileName,
  );
  if (!fs.existsSync(p) || !fs.statSync(p).isFile()) return null;
  const ext = path.extname(fileName).toLowerCase();
  const contentType =
    ext === ".jpg" || ext === ".jpeg"
      ? "image/jpeg"
      : ext === ".webp"
        ? "image/webp"
        : "image/png";
  return { filePath: p, contentType };
}

export function stripEpisodeFromRootTsx(rootSource: string, epId: string): string {
  const lines = rootSource.split(/\r?\n/);

  const importPatterns: RegExp[] = [];
  const compIdMatchers: RegExp[] = [];
  const symbolMatchers: RegExp[] = [];

  if (epId === "ep1") {
    importPatterns.push(/from\s+["']\.\/ep1\/Episode["']/);
    compIdMatchers.push(/^(?:Short|Short16x9|Shot|Stills)$/);
  } else if (epId === "ep1long") {
    importPatterns.push(/from\s+["']\.\/ep1\/Long["']/);
    compIdMatchers.push(/^Long$/);
  } else {
    const escaped = epId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    importPatterns.push(new RegExp(`from\\s+["']\\.\\/${escaped}(?:\\/|["'])`));
    const m = epId.match(/^ep(\d+)$/i);
    if (m) {
      const n = m[1];
      // Match ShortN, ShortNFast, ShortNMaster15, ShotN, StillsN (without matching ShortN0!)
      compIdMatchers.push(new RegExp(`^(?:Short|Shot|Stills)${n}(?:$|[^0-9])`));
      symbolMatchers.push(
        new RegExp(
          `\\b(?:Episode|ShotStill|StillsSequence|totalFrames|stillsCount)${n}\\b`,
        ),
      );
    } else {
      compIdMatchers.push(new RegExp(`^(?:Short|Shot|Stills)_${escaped}$`));
      symbolMatchers.push(
        new RegExp(
          `\\b(?:Episode|ShotStill|StillsSequence|totalFrames|stillsCount)_${escaped}\\b`,
        ),
      );
    }
  }

  const filtered = lines.filter((line) => {
    if (importPatterns.some((rx) => rx.test(line))) {
      return false;
    }
    const compMatch = line.match(/<Composition\b[^>]*\bid=["']([^"']+)["']/);
    if (compMatch) {
      const cid = compMatch[1] || "";
      if (compIdMatchers.some((rx) => rx.test(cid))) {
        return false;
      }
      if (symbolMatchers.some((rx) => rx.test(line))) {
        return false;
      }
    }
    return true;
  });

  return filtered.join("\n");
}

export type DeleteEpisodeResult = {
  deleted: boolean;
  removedPaths: string[];
  rootUpdated: boolean;
};

export function deleteAnimatedShortEpisode(
  id: string,
  baseDir = process.cwd(),
): DeleteEpisodeResult | null {
  if (!isValidEpisodeId(id)) return null;

  const root = getAnimatedShortsRoot(baseDir);
  const epDir = path.join(root, "episodes", id);
  if (!fs.existsSync(epDir) || !fs.statSync(epDir).isDirectory()) {
    return null;
  }

  const removedPaths: string[] = [];
  const removeIfExists = (targetPath: string) => {
    if (fs.existsSync(targetPath)) {
      fs.rmSync(targetPath, { recursive: true, force: true });
      removedPaths.push(path.relative(root, targetPath));
    }
  };

  // 1. Episode folder (shots, story, timing, sound, metrics, stills, out/*.mp4)
  removeIfExists(epDir);
  // 2. Public media folder (voice.wav, bed.wav, mix.wav, art/*, bg/*)
  removeIfExists(path.join(root, "public", id));
  // 3. Remotion bundle & stills temp caches
  removeIfExists(path.join(root, "out", `bundle_${id}`));
  removeIfExists(path.join(root, "out", `stills_seq_${id}`));

  // 4. Episode TypeScript source code (respecting ep1 <-> ep1long shared files)
  if (id === "ep1long") {
    removeIfExists(path.join(root, "src", "ep1", "Long.tsx"));
  } else if (id === "ep1") {
    const ep1LongStillExists = fs.existsSync(path.join(root, "episodes", "ep1long"));
    if (ep1LongStillExists) {
      removeIfExists(path.join(root, "src", "ep1", "Episode.tsx"));
    } else {
      removeIfExists(path.join(root, "src", "ep1"));
    }
  } else {
    removeIfExists(path.join(root, "src", id));
  }

  // 5. Cleanly unregister imports & Compositions in src/Root.tsx
  let rootUpdated = false;
  const rootTsxPath = path.join(root, "src", "Root.tsx");
  if (fs.existsSync(rootTsxPath)) {
    const original = fs.readFileSync(rootTsxPath, "utf8");
    const updated = stripEpisodeFromRootTsx(original, id);
    if (updated !== original) {
      fs.writeFileSync(rootTsxPath, updated, "utf8");
      rootUpdated = true;
    }
  }

  return {
    deleted: true,
    removedPaths,
    rootUpdated,
  };
}
