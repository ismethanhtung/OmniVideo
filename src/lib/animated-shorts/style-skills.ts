import fs from "node:fs";
import path from "node:path";

export type StyleSkillAsset = {
  file: string;
  label: string;
  component?: string;
  url: string;
};

export type AnimatedShortStyleSkill = {
  id: string;
  name: string;
  shortLabel: string;
  engine: string;
  speedRating: string;
  thermalRating: string;
  visualQuality: string;
  sampleEpisodeId: string;
  description: string;
  bestFor: string[];
  assets: StyleSkillAsset[];
  promptTemplate: string;
  skillPath: string;
  hasPreview: boolean;
  previewUrl: string | null;
  skillMarkdown: string;
};

const SAFE_STYLE_ID = /^[a-z0-9-]+$/;

export function isValidStyleSkillId(id: string): boolean {
  return SAFE_STYLE_ID.test(id) && id.startsWith("video-style-");
}

export function getStyleSkillsRoot(baseDir = process.cwd()): string {
  return path.join(baseDir, ".agents", "skills");
}

type RawStyleJson = Partial<{
  id: string;
  name: string;
  shortLabel: string;
  engine: string;
  speedRating: string;
  thermalRating: string;
  visualQuality: string;
  sampleEpisodeId: string;
  previewFile: string;
  description: string;
  bestFor: string[];
  assets: Array<{ file: string; label?: string; component?: string }>;
  promptTemplate: string;
}>;

const SAFE_ASSET_FILE = /^[a-zA-Z0-9._-]+\.(svg|png|jpg|jpeg|webp)$/i;

export function resolveStyleSkillAssetPath(
  styleId: string,
  assetFile: string,
  baseDir = process.cwd(),
): { filePath: string; contentType: string } | null {
  if (!isValidStyleSkillId(styleId) || !SAFE_ASSET_FILE.test(assetFile)) {
    return null;
  }
  const filePath = path.join(getStyleSkillsRoot(baseDir), styleId, "assets", assetFile);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return null;
  }
  const ext = path.extname(assetFile).toLowerCase();
  const contentType =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";
  return { filePath, contentType };
}

export function resolveStyleSkillPreviewPath(
  styleId: string,
  baseDir = process.cwd(),
): { filePath: string; contentType: string } | null {
  if (!isValidStyleSkillId(styleId)) return null;
  const dir = path.join(getStyleSkillsRoot(baseDir), styleId);
  if (!fs.existsSync(dir)) return null;

  const candidates = ["preview.jpg", "preview.jpeg", "preview.png", "preview.webp", "preview.svg"];
  for (const name of candidates) {
    const candidate = path.join(dir, name);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const ext = path.extname(name).toLowerCase();
      const contentType =
        ext === ".svg"
          ? "image/svg+xml"
          : ext === ".png"
            ? "image/png"
            : ext === ".webp"
              ? "image/webp"
              : "image/jpeg";
      return { filePath: candidate, contentType };
    }
  }
  return null;
}

export function listAnimatedShortStyleSkills(
  baseDir = process.cwd(),
): AnimatedShortStyleSkill[] {
  const root = getStyleSkillsRoot(baseDir);
  if (!fs.existsSync(root)) return [];

  const entries = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && isValidStyleSkillId(e.name))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b));

  const skills: AnimatedShortStyleSkill[] = [];

  for (const dirName of entries) {
    const dir = path.join(root, dirName);
    const skillMdPath = path.join(dir, "SKILL.md");
    const styleJsonPath = path.join(dir, "style.json");
    if (!fs.existsSync(skillMdPath)) continue;

    let meta: RawStyleJson = {};
    try {
      if (fs.existsSync(styleJsonPath)) {
        meta = JSON.parse(fs.readFileSync(styleJsonPath, "utf8")) as RawStyleJson;
      }
    } catch {
      meta = {};
    }

    const skillMarkdown = fs.readFileSync(skillMdPath, "utf8");
    const preview = resolveStyleSkillPreviewPath(dirName, baseDir);
    const assets: StyleSkillAsset[] = Array.isArray(meta.assets)
      ? meta.assets
          .filter((a) => a && typeof a.file === "string" && SAFE_ASSET_FILE.test(a.file))
          .filter((a) => Boolean(resolveStyleSkillAssetPath(dirName, a.file, baseDir)))
          .map((a) => ({
            file: a.file,
            label: a.label || a.file,
            component: a.component,
            url: `/api/animated-shorts/styles/${dirName}/assets/${encodeURIComponent(a.file)}`,
          }))
      : [];

    skills.push({
      id: dirName,
      name: meta.name || dirName,
      shortLabel: meta.shortLabel || dirName,
      engine: meta.engine || "Remotion",
      speedRating: meta.speedRating || "Nhanh",
      thermalRating: meta.thermalRating || "Tối ưu",
      visualQuality: meta.visualQuality || "Cao",
      sampleEpisodeId: meta.sampleEpisodeId || "",
      description: meta.description || "",
      bestFor: Array.isArray(meta.bestFor) ? meta.bestFor : [],
      assets,
      promptTemplate:
        meta.promptTemplate ||
        `Dùng skill ${dirName} để làm 1 tập Animated Short mới về chủ đề: [NHẬP CHỦ ĐỀ]`,
      skillPath: `.agents/skills/${dirName}/SKILL.md`,
      hasPreview: Boolean(preview),
      previewUrl: preview ? `/api/animated-shorts/styles/${dirName}/preview` : null,
      skillMarkdown,
    });
  }

  return skills;
}

export function deleteAnimatedShortStyleSkill(
  styleId: string,
  baseDir = process.cwd(),
): { deleted: boolean; removedPath: string } | null {
  if (!isValidStyleSkillId(styleId)) return null;
  const dir = path.join(getStyleSkillsRoot(baseDir), styleId);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    return null;
  }
  fs.rmSync(dir, { recursive: true, force: true });
  return {
    deleted: true,
    removedPath: `.agents/skills/${styleId}`,
  };
}
