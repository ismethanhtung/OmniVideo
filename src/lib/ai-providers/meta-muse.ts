export const DEFAULT_META_MUSE_BASE_URL = "https://api.meta.ai/v1";

export class MetaMuseError extends Error {
  code: string;
  status: number;
  detail?: unknown;

  constructor(options: {
    code: string;
    message: string;
    status?: number;
    detail?: unknown;
  }) {
    super(options.message);
    this.name = "MetaMuseError";
    this.code = options.code;
    this.status = options.status ?? 500;
    this.detail = options.detail;
  }
}

export type MetaMuseConnectionInput = {
  baseUrl?: string;
  apiKey?: string;
};

export type MetaMuseModelInfo = {
  id: string;
  ownedBy?: string;
  created?: number;
};

export type MetaMuseChatInput = MetaMuseConnectionInput & {
  model: string;
  endpointMode?: "chat_completions" | "responses";
  systemPrompt?: string;
  prompt: string;
  imageUrl?: string;
  temperature?: number;
  maxTokens?: number;
};

export type MetaMuseChatResult = {
  endpoint: string;
  model: string;
  text: string;
  latencyMs: number;
  usage?: Record<string, unknown>;
  raw: unknown;
};

export type MetaMuseMediaInput = MetaMuseConnectionInput & {
  mode: "image" | "video";
  model: string;
  prompt: string;
  endpointPath?: string;
  aspectRatio?: string;
  durationSeconds?: number;
  referenceImageUrl?: string;
};

export type MetaMuseMediaResult = {
  endpoint: string;
  mode: "image" | "video";
  model: string;
  latencyMs: number;
  status: string;
  jobId: string | null;
  imageUrls: string[];
  videoUrls: string[];
  raw: unknown;
};

export type MetaMusePollInput = MetaMuseConnectionInput & {
  jobId: string;
  statusPath?: string;
};

export function normalizeMetaMuseBaseUrl(rawUrl?: string): string {
  const candidate = (rawUrl || DEFAULT_META_MUSE_BASE_URL).trim();
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new MetaMuseError({
      code: "META_MUSE_INVALID_BASE_URL",
      message: "Base URL không hợp lệ. Ví dụ: https://api.meta.ai/v1",
      status: 400,
    });
  }

  const isLocalHttp =
    parsed.protocol === "http:" &&
    (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");
  if (parsed.protocol !== "https:" && !isLocalHttp) {
    throw new MetaMuseError({
      code: "META_MUSE_INVALID_BASE_URL",
      message: "Base URL chỉ chấp nhận HTTPS (hoặc http://localhost cho local proxy).",
      status: 400,
    });
  }

  return parsed.toString().replace(/\/+$/, "");
}

export function resolveMetaMuseApiKey(rawKey?: string): string {
  const key = (rawKey || process.env.META_MODEL_API_KEY || "").trim();
  if (!key) {
    throw new MetaMuseError({
      code: "META_MUSE_API_KEY_REQUIRED",
      message:
        "Thiếu API Key. Nhập Meta Model API Key (hoặc cấu hình biến môi trường META_MODEL_API_KEY).",
      status: 400,
    });
  }
  return key;
}

export function sanitizeEndpointPath(rawPath: string, fallback: string): string {
  const trimmed = (rawPath || fallback).trim();
  if (!trimmed) return fallback;
  if (/^https?:\/\//i.test(trimmed)) {
    throw new MetaMuseError({
      code: "META_MUSE_INVALID_ENDPOINT_PATH",
      message: "Endpoint path phải là đường dẫn tương đối (bắt đầu bằng /).",
      status: 400,
    });
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function extractChatText(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const obj = payload as Record<string, unknown>;

  // OpenAI Chat Completions format
  if (Array.isArray(obj.choices) && obj.choices.length > 0) {
    const first = obj.choices[0] as Record<string, unknown>;
    const message = first?.message as Record<string, unknown> | undefined;
    if (typeof message?.content === "string") {
      return message.content;
    }
    if (Array.isArray(message?.content)) {
      const joined = message.content
        .map((part) => {
          if (typeof part === "string") return part;
          if (part && typeof part === "object" && "text" in part) {
            return String((part as { text?: unknown }).text ?? "");
          }
          return "";
        })
        .filter(Boolean)
        .join("\n");
      if (joined) return joined;
    }
    if (typeof first?.text === "string") return first.text;
  }

  // Meta / OpenAI Responses API format
  if (typeof obj.output_text === "string" && obj.output_text.trim()) {
    return obj.output_text;
  }
  if (Array.isArray(obj.output)) {
    const texts: string[] = [];
    for (const item of obj.output) {
      if (!item || typeof item !== "object") continue;
      const content = (item as Record<string, unknown>).content;
      if (typeof content === "string") {
        texts.push(content);
      } else if (Array.isArray(content)) {
        for (const c of content) {
          if (c && typeof c === "object" && typeof (c as Record<string, unknown>).text === "string") {
            texts.push(String((c as Record<string, unknown>).text));
          }
        }
      }
    }
    if (texts.length > 0) return texts.join("\n");
  }

  // Anthropic Messages format fallback
  if (Array.isArray(obj.content)) {
    const texts = obj.content
      .map((c) =>
        c && typeof c === "object" && typeof (c as Record<string, unknown>).text === "string"
          ? String((c as Record<string, unknown>).text)
          : "",
      )
      .filter(Boolean);
    if (texts.length > 0) return texts.join("\n");
  }

  return "";
}

export function extractMediaOutputs(payload: unknown): {
  jobId: string | null;
  status: string;
  imageUrls: string[];
  videoUrls: string[];
} {
  const imageUrls = new Set<string>();
  const videoUrls = new Set<string>();
  let jobId: string | null = null;
  let status = "completed";

  if (payload && typeof payload === "object") {
    const root = payload as Record<string, unknown>;
    if (typeof root.id === "string" && root.id.trim()) jobId = root.id.trim();
    else if (typeof root.task_id === "string" && root.task_id.trim()) jobId = root.task_id.trim();
    else if (typeof root.job_id === "string" && root.job_id.trim()) jobId = root.job_id.trim();

    if (typeof root.status === "string" && root.status.trim()) {
      status = root.status.trim();
    }
  }

  const visit = (node: unknown, depth = 0) => {
    if (!node || depth > 8) return;
    if (typeof node === "string") {
      const s = node.trim();
      if (/^https?:\/\/.+\.(mp4|webm|mov)(\?.*)?$/i.test(s) || /^data:video\//i.test(s)) {
        videoUrls.add(s);
      } else if (
        /^https?:\/\/.+\.(png|jpg|jpeg|webp|gif)(\?.*)?$/i.test(s) ||
        /^data:image\//i.test(s)
      ) {
        imageUrls.add(s);
      }
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) visit(item, depth + 1);
      return;
    }
    if (typeof node === "object") {
      const rec = node as Record<string, unknown>;
      if (typeof rec.b64_json === "string" && rec.b64_json.trim()) {
        imageUrls.add(`data:image/png;base64,${rec.b64_json.trim()}`);
      }
      if (typeof rec.video_url === "string" && /^https?:\/\//i.test(rec.video_url)) {
        videoUrls.add(rec.video_url);
      }
      if (typeof rec.image_url === "string" && /^https?:\/\//i.test(rec.image_url)) {
        imageUrls.add(rec.image_url);
      }
      if (typeof rec.url === "string" && /^https?:\/\//i.test(rec.url)) {
        if (/\.(mp4|webm|mov)(\?|$)/i.test(rec.url) || rec.type === "video") {
          videoUrls.add(rec.url);
        } else {
          imageUrls.add(rec.url);
        }
      }
      for (const value of Object.values(rec)) {
        visit(value, depth + 1);
      }
    }
  };

  visit(payload);

  if (jobId && imageUrls.size === 0 && videoUrls.size === 0 && status === "completed") {
    status = "pending";
  }

  return {
    jobId,
    status,
    imageUrls: Array.from(imageUrls),
    videoUrls: Array.from(videoUrls),
  };
}

async function fetchMetaJson(
  url: string,
  init: RequestInit,
  fetchFn: typeof fetch = fetch,
): Promise<{ status: number; body: unknown; latencyMs: number }> {
  const startedAt = Date.now();
  let res: Response;
  try {
    res = await fetchFn(url, init);
  } catch (err) {
    throw new MetaMuseError({
      code: "META_MUSE_NETWORK_ERROR",
      message: `Không thể kết nối tới ${url}: ${err instanceof Error ? err.message : String(err)}`,
      status: 502,
    });
  }

  const latencyMs = Date.now() - startedAt;
  const text = await res.text();
  let body: unknown = text;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { rawText: text };
  }

  if (!res.ok) {
    const errMsg =
      (body &&
        typeof body === "object" &&
        "error" in body &&
        typeof (body as { error?: { message?: unknown } | string }).error === "object" &&
        (body as { error?: { message?: unknown } }).error?.message) ||
      (body &&
        typeof body === "object" &&
        "message" in body &&
        (body as { message?: unknown }).message) ||
      (body &&
        typeof body === "object" &&
        "error" in body &&
        typeof (body as { error?: unknown }).error === "string" &&
        (body as { error?: string }).error) ||
      `HTTP ${res.status} từ ${url}`;

    throw new MetaMuseError({
      code:
        res.status === 401 || res.status === 403
          ? "META_MUSE_AUTH_ERROR"
          : res.status === 429
            ? "META_MUSE_RATE_LIMITED"
            : "META_MUSE_UPSTREAM_ERROR",
      message: String(errMsg),
      status: res.status >= 400 && res.status < 600 ? res.status : 502,
      detail: body,
    });
  }

  return { status: res.status, body, latencyMs };
}

export async function listMetaMuseModels(
  input: MetaMuseConnectionInput,
  fetchFn: typeof fetch = fetch,
): Promise<{ models: MetaMuseModelInfo[]; latencyMs: number; raw: unknown }> {
  const baseUrl = normalizeMetaMuseBaseUrl(input.baseUrl);
  const apiKey = resolveMetaMuseApiKey(input.apiKey);

  const { body, latencyMs } = await fetchMetaJson(
    `${baseUrl}/models`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
    },
    fetchFn,
  );

  const rawList =
    body && typeof body === "object" && Array.isArray((body as { data?: unknown[] }).data)
      ? (body as { data: unknown[] }).data
      : Array.isArray(body)
        ? body
        : [];

  const models: MetaMuseModelInfo[] = rawList
    .map((item) => {
      if (typeof item === "string") return { id: item };
      if (item && typeof item === "object" && typeof (item as { id?: unknown }).id === "string") {
        const rec = item as Record<string, unknown>;
        return {
          id: String(rec.id),
          ownedBy: typeof rec.owned_by === "string" ? rec.owned_by : undefined,
          created: typeof rec.created === "number" ? rec.created : undefined,
        };
      }
      return null;
    })
    .filter((m): m is MetaMuseModelInfo => m !== null);

  return { models, latencyMs, raw: body };
}

export async function runMetaMuseChat(
  input: MetaMuseChatInput,
  fetchFn: typeof fetch = fetch,
): Promise<MetaMuseChatResult> {
  const baseUrl = normalizeMetaMuseBaseUrl(input.baseUrl);
  const apiKey = resolveMetaMuseApiKey(input.apiKey);
  const prompt = (input.prompt || "").trim();
  if (!prompt) {
    throw new MetaMuseError({
      code: "META_MUSE_EMPTY_PROMPT",
      message: "Vui lòng nhập nội dung câu hỏi (prompt).",
      status: 400,
    });
  }

  const model = (input.model || "muse-spark-1.3").trim();
  const mode = input.endpointMode ?? "chat_completions";
  const endpointPath = mode === "responses" ? "/responses" : "/chat/completions";
  const endpoint = `${baseUrl}${endpointPath}`;

  const userContent = input.imageUrl?.trim()
    ? [
        { type: "text", text: prompt },
        { type: "image_url", image_url: { url: input.imageUrl.trim() } },
      ]
    : prompt;

  const messages: Array<{ role: string; content: unknown }> = [];
  if (input.systemPrompt?.trim()) {
    messages.push({ role: "system", content: input.systemPrompt.trim() });
  }
  messages.push({ role: "user", content: userContent });

  const requestBody: Record<string, unknown> =
    mode === "responses"
      ? {
          model,
          input: messages,
          ...(typeof input.temperature === "number" && Number.isFinite(input.temperature)
            ? { temperature: input.temperature }
            : {}),
          ...(typeof input.maxTokens === "number" && Number.isFinite(input.maxTokens)
            ? { max_output_tokens: input.maxTokens }
            : {}),
        }
      : {
          model,
          messages,
          ...(typeof input.temperature === "number" && Number.isFinite(input.temperature)
            ? { temperature: input.temperature }
            : {}),
          ...(typeof input.maxTokens === "number" && Number.isFinite(input.maxTokens)
            ? { max_tokens: input.maxTokens }
            : {}),
        };

  const { body, latencyMs } = await fetchMetaJson(
    endpoint,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(requestBody),
    },
    fetchFn,
  );

  const usage =
    body && typeof body === "object" && "usage" in body
      ? ((body as { usage?: Record<string, unknown> }).usage ?? undefined)
      : undefined;

  return {
    endpoint,
    model,
    text: extractChatText(body),
    latencyMs,
    usage,
    raw: body,
  };
}

export async function runMetaMuseMedia(
  input: MetaMuseMediaInput,
  fetchFn: typeof fetch = fetch,
): Promise<MetaMuseMediaResult> {
  const baseUrl = normalizeMetaMuseBaseUrl(input.baseUrl);
  const apiKey = resolveMetaMuseApiKey(input.apiKey);
  const prompt = (input.prompt || "").trim();
  if (!prompt) {
    throw new MetaMuseError({
      code: "META_MUSE_EMPTY_PROMPT",
      message: "Vui lòng nhập prompt mô tả ảnh/video.",
      status: 400,
    });
  }

  const defaultPath = input.mode === "image" ? "/images/generations" : "/jobs";
  const endpointPath = sanitizeEndpointPath(input.endpointPath || "", defaultPath);
  const endpoint = `${baseUrl}${endpointPath}`;
  const model = (input.model || (input.mode === "image" ? "muse-image-economy" : "muse-video")).trim();

  const isJobEndpoint = endpointPath.includes("/jobs");
  const requestBody: Record<string, unknown> = isJobEndpoint
    ? {
        model,
        input: {
          prompt,
          ...(input.aspectRatio ? { aspect_ratio: input.aspectRatio } : {}),
          ...(input.mode === "video" && input.durationSeconds
            ? { duration: input.durationSeconds }
            : {}),
          ...(input.referenceImageUrl?.trim()
            ? { image_url: input.referenceImageUrl.trim() }
            : {}),
        },
      }
    : {
        model,
        prompt,
        ...(input.aspectRatio ? { aspect_ratio: input.aspectRatio } : {}),
        ...(input.mode === "video" && input.durationSeconds
          ? { duration: input.durationSeconds }
          : {}),
        ...(input.referenceImageUrl?.trim()
          ? { image_url: input.referenceImageUrl.trim() }
          : {}),
      };

  const { body, latencyMs } = await fetchMetaJson(
    endpoint,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(requestBody),
    },
    fetchFn,
  );

  const extracted = extractMediaOutputs(body);
  return {
    endpoint,
    mode: input.mode,
    model,
    latencyMs,
    status: extracted.status,
    jobId: extracted.jobId,
    imageUrls: extracted.imageUrls,
    videoUrls: extracted.videoUrls,
    raw: body,
  };
}

export async function pollMetaMuseJob(
  input: MetaMusePollInput,
  fetchFn: typeof fetch = fetch,
): Promise<{
  endpoint: string;
  latencyMs: number;
  jobId: string;
  status: string;
  imageUrls: string[];
  videoUrls: string[];
  raw: unknown;
}> {
  const baseUrl = normalizeMetaMuseBaseUrl(input.baseUrl);
  const apiKey = resolveMetaMuseApiKey(input.apiKey);
  const jobId = (input.jobId || "").trim();
  if (!jobId) {
    throw new MetaMuseError({
      code: "META_MUSE_JOB_ID_REQUIRED",
      message: "Thiếu jobId để kiểm tra trạng thái.",
      status: 400,
    });
  }

  const defaultPath = `/jobs/${encodeURIComponent(jobId)}`;
  const endpointPath = sanitizeEndpointPath(input.statusPath || "", defaultPath);
  const endpoint = `${baseUrl}${endpointPath}`;

  const { body, latencyMs } = await fetchMetaJson(
    endpoint,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
    },
    fetchFn,
  );

  const extracted = extractMediaOutputs(body);
  return {
    endpoint,
    latencyMs,
    jobId: extracted.jobId ?? jobId,
    status: extracted.status,
    imageUrls: extracted.imageUrls,
    videoUrls: extracted.videoUrls,
    raw: body,
  };
}
