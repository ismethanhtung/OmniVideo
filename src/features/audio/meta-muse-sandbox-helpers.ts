export const META_MUSE_DEFAULT_BASE_URL = "https://api.meta.ai/v1";

export const META_MUSE_SUGGESTED_MODELS = {
  chat: ["muse-spark-1.3", "muse-spark-1.1", "muse-wonder-1.0"],
  image: ["muse-image-economy", "muse-image-1.0"],
  video: ["muse-video", "muse-video-1.0"],
} as const;

export const META_MUSE_IMAGE_ENDPOINTS = [
  { value: "/images/generations", label: "POST /images/generations (OpenAI-style)" },
  { value: "/jobs", label: "POST /jobs (Meta Async Job API)" },
] as const;

export const META_MUSE_VIDEO_ENDPOINTS = [
  { value: "/jobs", label: "POST /jobs (Meta Async Job API)" },
  { value: "/videos/generations", label: "POST /videos/generations (Direct)" },
] as const;

export type MetaMuseTab = "chat" | "image" | "video";

export function mergeModelSuggestions(
  suggested: readonly string[],
  loaded: Array<{ id: string }>,
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of loaded) {
    const id = m.id.trim();
    if (id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  for (const s of suggested) {
    if (!seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  }
  return out;
}

export function formatJsonSafe(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
