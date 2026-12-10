"use client";

import { useMemo, useState } from "react";
import {
  Bot,
  Film,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  MessageSquare,
  RefreshCw,
  Send,
} from "lucide-react";

import {
  formatJsonSafe,
  mergeModelSuggestions,
  META_MUSE_DEFAULT_BASE_URL,
  META_MUSE_IMAGE_ENDPOINTS,
  META_MUSE_SUGGESTED_MODELS,
  META_MUSE_VIDEO_ENDPOINTS,
  type MetaMuseTab,
} from "./meta-muse-sandbox-helpers";

type LoadedModel = {
  id: string;
  ownedBy?: string;
};

type ChatOutput = {
  endpoint: string;
  model: string;
  text: string;
  latencyMs: number;
  usage?: Record<string, unknown>;
  raw: unknown;
};

type MediaOutput = {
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

export function MetaMuseSandbox() {
  const [baseUrl, setBaseUrl] = useState(META_MUSE_DEFAULT_BASE_URL);
  const [apiKey, setApiKey] = useState("");
  const [loadedModels, setLoadedModels] = useState<LoadedModel[]>([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [modelsNotice, setModelsNotice] = useState<string | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<MetaMuseTab>("chat");

  // Chat tab state
  const [chatModel, setChatModel] = useState<string>(META_MUSE_SUGGESTED_MODELS.chat[0]);
  const [chatEndpointMode, setChatEndpointMode] = useState<"chat_completions" | "responses">(
    "chat_completions",
  );
  const [chatSystemPrompt, setChatSystemPrompt] = useState("");
  const [chatPrompt, setChatPrompt] = useState(
    "Write a punchy 3-sentence narration script about Pheasant Island (between France and Spain) for a 30-second animated short.",
  );
  const [chatImageUrl, setChatImageUrl] = useState("");
  const [chatRunning, setChatRunning] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [chatResult, setChatResult] = useState<ChatOutput | null>(null);

  // Image tab state
  const [imageModel, setImageModel] = useState<string>(META_MUSE_SUGGESTED_MODELS.image[0]);
  const [imageEndpointPath, setImageEndpointPath] = useState<string>(
    META_MUSE_IMAGE_ENDPOINTS[0].value,
  );
  const [imagePrompt, setImagePrompt] = useState(
    "Minimalist 2D flat editorial illustration of a tiny green island in the middle of a narrow river between France and Spain, golden hour, clean vector aesthetic",
  );
  const [imageAspectRatio, setImageAspectRatio] = useState("9:16");
  const [imageRefUrl, setImageRefUrl] = useState("");
  const [imageRunning, setImageRunning] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [imageResult, setImageResult] = useState<MediaOutput | null>(null);

  // Video tab state
  const [videoModel, setVideoModel] = useState<string>(META_MUSE_SUGGESTED_MODELS.video[0]);
  const [videoEndpointPath, setVideoEndpointPath] = useState<string>(
    META_MUSE_VIDEO_ENDPOINTS[0].value,
  );
  const [videoPrompt, setVideoPrompt] = useState(
    "Slow cinematic drone flyover of a small tree-covered island in the middle of a calm river at sunrise, soft mist, 4k",
  );
  const [videoAspectRatio, setVideoAspectRatio] = useState("9:16");
  const [videoDuration, setVideoDuration] = useState("5");
  const [videoRefUrl, setVideoRefUrl] = useState("");
  const [videoRunning, setVideoRunning] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [videoResult, setVideoResult] = useState<MediaOutput | null>(null);
  const [pollingJob, setPollingJob] = useState(false);

  const chatModelOptions = useMemo(
    () => mergeModelSuggestions(META_MUSE_SUGGESTED_MODELS.chat, loadedModels),
    [loadedModels],
  );
  const imageModelOptions = useMemo(
    () => mergeModelSuggestions(META_MUSE_SUGGESTED_MODELS.image, loadedModels),
    [loadedModels],
  );
  const videoModelOptions = useMemo(
    () => mergeModelSuggestions(META_MUSE_SUGGESTED_MODELS.video, loadedModels),
    [loadedModels],
  );

  const callMetaApi = async (body: Record<string, unknown>) => {
    const res = await fetch("/api/ai-providers/meta-muse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        baseUrl,
        apiKey: apiKey.trim() || undefined,
        ...body,
      }),
    });
    const parsed = (await res.json()) as {
      ok?: boolean;
      error?: string;
      errorCode?: string;
      data?: unknown;
    };
    if (!res.ok || !parsed.ok) {
      throw new Error(
        parsed.error || `Request failed (${res.status})`,
      );
    }
    return parsed.data;
  };

  const handleLoadModels = async () => {
    setLoadingModels(true);
    setConnectionError(null);
    setModelsNotice(null);
    try {
      const data = (await callMetaApi({ action: "models" })) as {
        models: LoadedModel[];
        latencyMs: number;
      };
      setLoadedModels(data.models ?? []);
      setModelsNotice(
        `Đã tải ${data.models?.length ?? 0} model từ ${baseUrl} (${data.latencyMs}ms).`,
      );
    } catch (err) {
      setConnectionError(err instanceof Error ? err.message : "Failed to load models.");
    } finally {
      setLoadingModels(false);
    }
  };

  const handleRunChat = async () => {
    setChatRunning(true);
    setChatError(null);
    try {
      const data = (await callMetaApi({
        action: "chat",
        model: chatModel,
        endpointMode: chatEndpointMode,
        systemPrompt: chatSystemPrompt,
        prompt: chatPrompt,
        imageUrl: chatImageUrl,
      })) as ChatOutput;
      setChatResult(data);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : "Chat request failed.");
    } finally {
      setChatRunning(false);
    }
  };

  const handleRunImage = async () => {
    setImageRunning(true);
    setImageError(null);
    try {
      const data = (await callMetaApi({
        action: "image",
        model: imageModel,
        endpointPath: imageEndpointPath,
        prompt: imagePrompt,
        aspectRatio: imageAspectRatio,
        referenceImageUrl: imageRefUrl,
      })) as MediaOutput;
      setImageResult(data);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : "Image generation failed.");
    } finally {
      setImageRunning(false);
    }
  };

  const handleRunVideo = async () => {
    setVideoRunning(true);
    setVideoError(null);
    try {
      const data = (await callMetaApi({
        action: "video",
        model: videoModel,
        endpointPath: videoEndpointPath,
        prompt: videoPrompt,
        aspectRatio: videoAspectRatio,
        durationSeconds: Number(videoDuration) || 5,
        referenceImageUrl: videoRefUrl,
      })) as MediaOutput;
      setVideoResult(data);
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : "Video generation failed.");
    } finally {
      setVideoRunning(false);
    }
  };

  const handlePollJob = async (target: "image" | "video", jobId: string) => {
    setPollingJob(true);
    try {
      const data = (await callMetaApi({
        action: "poll",
        jobId,
      })) as Omit<MediaOutput, "mode" | "model">;

      if (target === "image") {
        setImageResult((prev) =>
          prev
            ? {
                ...prev,
                ...data,
                imageUrls:
                  data.imageUrls.length > 0 ? data.imageUrls : prev.imageUrls,
                videoUrls:
                  data.videoUrls.length > 0 ? data.videoUrls : prev.videoUrls,
              }
            : prev,
        );
      } else {
        setVideoResult((prev) =>
          prev
            ? {
                ...prev,
                ...data,
                imageUrls:
                  data.imageUrls.length > 0 ? data.imageUrls : prev.imageUrls,
                videoUrls:
                  data.videoUrls.length > 0 ? data.videoUrls : prev.videoUrls,
              }
            : prev,
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Poll job failed.";
      if (target === "image") setImageError(msg);
      else setVideoError(msg);
    } finally {
      setPollingJob(false);
    }
  };

  return (
    <section className="space-y-3 border-b border-main pb-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-accent" />
          <h2 className="text-[13px] font-semibold text-main">
            Meta AI / Muse API Lab (Chat · Image · Video)
          </h2>
        </div>
        <span className="text-[10px] font-medium text-muted">
          Official Meta Model API / OpenAI-compatible Gateway
        </span>
      </div>

      {/* Connection Bar */}
      <div className="space-y-2.5 border border-main bg-secondary/20 p-3.5">
        <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <label className="block">
            <span className="mb-1 block text-[10px] font-semibold text-muted">
              Base URL (Meta Model API hoặc OpenAI-compatible Gateway)
            </span>
            <input
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://api.meta.ai/v1"
              className="w-full border border-main bg-main px-2.5 py-1.5 font-mono text-[11px] text-main outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-muted">
              <KeyRound className="h-3 w-3" />
              Bearer API Key (hoặc để trống nếu đã set META_MODEL_API_KEY)
            </span>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-... / Meta Model API Key"
              className="w-full border border-main bg-main px-2.5 py-1.5 font-mono text-[11px] text-main outline-none focus:border-accent"
            />
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => void handleLoadModels()}
              disabled={loadingModels}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-main bg-main px-3 py-1.5 text-[11px] font-semibold text-main transition hover:border-accent disabled:opacity-50"
            >
              {loadingModels ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              Load Models
            </button>
          </div>
        </div>

        <p className="text-[10px] text-muted">
          Gọi trực tiếp qua Bearer API Key chuẩn chính thức (<code className="text-main">/models</code>,{" "}
          <code className="text-main">/chat/completions</code>, <code className="text-main">/responses</code>,{" "}
          <code className="text-main">/images/generations</code>, <code className="text-main">/jobs</code>).
          Bạn cũng có thể đổi Base URL sang bất kỳ API gateway chính thức nào hỗ trợ Muse Image / Muse Video.
        </p>

        {modelsNotice && (
          <div className="border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] text-emerald-500">
            {modelsNotice}
          </div>
        )}
        {connectionError && (
          <div className="border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-500">
            {connectionError}
          </div>
        )}
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "chat", label: "1. Hỏi đáp (Chat / Vision)", icon: MessageSquare },
            { id: "image", label: "2. Tạo ảnh (Image)", icon: ImageIcon },
            { id: "video", label: "3. Tạo video (Video)", icon: Film },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] font-semibold transition ${
                active
                  ? "border-accent bg-accent/15 text-main"
                  : "border-main bg-main text-muted hover:text-main"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Chat */}
      {activeTab === "chat" && (
        <div className="grid gap-4 lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="space-y-3 border border-main bg-secondary/10 p-3.5">
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Model</span>
                <input
                  list="meta-muse-chat-models"
                  value={chatModel}
                  onChange={(e) => setChatModel(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
                <datalist id="meta-muse-chat-models">
                  {chatModelOptions.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Endpoint</span>
                <select
                  value={chatEndpointMode}
                  onChange={(e) =>
                    setChatEndpointMode(
                      e.target.value === "responses" ? "responses" : "chat_completions",
                    )
                  }
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                >
                  <option value="chat_completions">/chat/completions</option>
                  <option value="responses">/responses</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                System Prompt (tùy chọn)
              </span>
              <input
                value={chatSystemPrompt}
                onChange={(e) => setChatSystemPrompt(e.target.value)}
                placeholder="You are a concise creative scriptwriter."
                className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                Reference Image URL (tùy chọn — test Multimodal Vision)
              </span>
              <input
                value={chatImageUrl}
                onChange={(e) => setChatImageUrl(e.target.value)}
                placeholder="https://example.com/frame.jpg"
                className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">Prompt</span>
              <textarea
                rows={4}
                value={chatPrompt}
                onChange={(e) => setChatPrompt(e.target.value)}
                className="w-full border border-main bg-main p-2 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <button
              type="button"
              onClick={() => void handleRunChat()}
              disabled={chatRunning || !chatPrompt.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {chatRunning ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              Gửi Chat Request
            </button>
          </div>

          <div className="space-y-3 border border-main bg-main p-3.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-main">Kết quả Chat</span>
              {chatResult && (
                <span className="font-mono text-[10px] text-muted">
                  {chatResult.model} · {(chatResult.latencyMs / 1000).toFixed(2)}s
                </span>
              )}
            </div>
            {chatError && (
              <div className="border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-500">
                {chatError}
              </div>
            )}
            {chatResult ? (
              <div className="space-y-2.5">
                <div className="whitespace-pre-wrap border border-main bg-secondary/10 p-3 text-[12px] leading-relaxed text-main">
                  {chatResult.text || "(Không trích xuất được text — xem Raw JSON bên dưới)"}
                </div>
                <details className="border border-main bg-secondary/10 p-2">
                  <summary className="cursor-pointer text-[10px] font-semibold text-muted">
                    Raw JSON ({chatResult.endpoint})
                  </summary>
                  <pre className="mt-2 max-h-60 overflow-auto text-[10px] text-muted">
                    {formatJsonSafe(chatResult.raw)}
                  </pre>
                </details>
              </div>
            ) : (
              <p className="text-[11px] text-muted">
                Nhập API Key ở trên rồi bấm Gửi Chat Request để kiểm tra kết nối Meta Model API.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Image */}
      {activeTab === "image" && (
        <div className="grid gap-4 lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="space-y-3 border border-main bg-secondary/10 p-3.5">
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Model</span>
                <input
                  list="meta-muse-image-models"
                  value={imageModel}
                  onChange={(e) => setImageModel(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
                <datalist id="meta-muse-image-models">
                  {imageModelOptions.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">
                  Aspect Ratio
                </span>
                <select
                  value={imageAspectRatio}
                  onChange={(e) => setImageAspectRatio(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                >
                  <option value="9:16">9:16 (Shorts)</option>
                  <option value="16:9">16:9 (Landscape)</option>
                  <option value="1:1">1:1 (Square)</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                Endpoint Path (có thể sửa theo gateway)
              </span>
              <input
                list="meta-muse-image-endpoints"
                value={imageEndpointPath}
                onChange={(e) => setImageEndpointPath(e.target.value)}
                className="w-full border border-main bg-main px-2 py-1.5 font-mono text-[11px] text-main outline-none focus:border-accent"
              />
              <datalist id="meta-muse-image-endpoints">
                {META_MUSE_IMAGE_ENDPOINTS.map((ep) => (
                  <option key={ep.value} value={ep.value}>
                    {ep.label}
                  </option>
                ))}
              </datalist>
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                Reference Image URL (tùy chọn — Image-to-Image)
              </span>
              <input
                value={imageRefUrl}
                onChange={(e) => setImageRefUrl(e.target.value)}
                placeholder="https://example.com/ref.png"
                className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">Prompt</span>
              <textarea
                rows={4}
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                className="w-full border border-main bg-main p-2 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <button
              type="button"
              onClick={() => void handleRunImage()}
              disabled={imageRunning || !imagePrompt.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {imageRunning ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5" />
              )}
              Tạo ảnh
            </button>
          </div>

          <MediaResultPane
            title="Kết quả Tạo ảnh"
            error={imageError}
            result={imageResult}
            polling={pollingJob}
            onPoll={(jobId) => void handlePollJob("image", jobId)}
          />
        </div>
      )}

      {/* Tab 3: Video */}
      {activeTab === "video" && (
        <div className="grid gap-4 lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="space-y-3 border border-main bg-secondary/10 p-3.5">
            <div className="grid grid-cols-3 gap-2">
              <label className="col-span-2 block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Model</span>
                <input
                  list="meta-muse-video-models"
                  value={videoModel}
                  onChange={(e) => setVideoModel(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
                <datalist id="meta-muse-video-models">
                  {videoModelOptions.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Giây</span>
                <input
                  type="number"
                  min="2"
                  max="15"
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">
                  Endpoint Path
                </span>
                <input
                  list="meta-muse-video-endpoints"
                  value={videoEndpointPath}
                  onChange={(e) => setVideoEndpointPath(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 font-mono text-[11px] text-main outline-none focus:border-accent"
                />
                <datalist id="meta-muse-video-endpoints">
                  {META_MUSE_VIDEO_ENDPOINTS.map((ep) => (
                    <option key={ep.value} value={ep.value}>
                      {ep.label}
                    </option>
                  ))}
                </datalist>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">
                  Aspect Ratio
                </span>
                <select
                  value={videoAspectRatio}
                  onChange={(e) => setVideoAspectRatio(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                >
                  <option value="9:16">9:16 (Shorts)</option>
                  <option value="16:9">16:9 (Landscape)</option>
                  <option value="1:1">1:1 (Square)</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                Reference Image URL (tùy chọn — Image-to-Video)
              </span>
              <input
                value={videoRefUrl}
                onChange={(e) => setVideoRefUrl(e.target.value)}
                placeholder="https://example.com/first-frame.png"
                className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">Prompt</span>
              <textarea
                rows={4}
                value={videoPrompt}
                onChange={(e) => setVideoPrompt(e.target.value)}
                className="w-full border border-main bg-main p-2 text-[11px] text-main outline-none focus:border-accent"
              />
            </label>

            <button
              type="button"
              onClick={() => void handleRunVideo()}
              disabled={videoRunning || !videoPrompt.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {videoRunning ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Film className="h-3.5 w-3.5" />
              )}
              Tạo video
            </button>
          </div>

          <MediaResultPane
            title="Kết quả Tạo video"
            error={videoError}
            result={videoResult}
            polling={pollingJob}
            onPoll={(jobId) => void handlePollJob("video", jobId)}
          />
        </div>
      )}
    </section>
  );
}

function MediaResultPane({
  title,
  error,
  result,
  polling,
  onPoll,
}: {
  title: string;
  error: string | null;
  result: MediaOutput | null;
  polling: boolean;
  onPoll: (jobId: string) => void;
}) {
  return (
    <div className="space-y-3 border border-main bg-main p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-main">{title}</span>
        {result && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-muted">
              Status: <strong className="text-main">{result.status}</strong> ·{" "}
              {(result.latencyMs / 1000).toFixed(2)}s
            </span>
            {result.jobId && (
              <button
                type="button"
                onClick={() => onPoll(result.jobId!)}
                disabled={polling}
                className="inline-flex items-center gap-1 border border-main bg-secondary/20 px-2 py-0.5 text-[10px] font-semibold text-main hover:border-accent disabled:opacity-50"
              >
                {polling ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <RefreshCw className="h-3 w-3" />
                )}
                Poll Job ({result.jobId.slice(0, 12)})
              </button>
            )}
          </div>
        )}
      </div>

      {error && (
        <div className="border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-500">
          {error}
        </div>
      )}

      {result ? (
        <div className="space-y-3">
          {result.videoUrls.length > 0 && (
            <div className="grid gap-3">
              {result.videoUrls.map((url) => (
                <video
                  key={url}
                  src={url}
                  controls
                  className="max-h-96 w-full border border-main bg-black"
                />
              ))}
            </div>
          )}

          {result.imageUrls.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {result.imageUrls.map((url) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={url}
                  src={url}
                  alt="Generated output"
                  className="max-h-96 w-full border border-main object-contain"
                />
              ))}
            </div>
          )}

          {result.imageUrls.length === 0 && result.videoUrls.length === 0 && (
            <div className="border border-dashed border-main p-3 text-[11px] text-muted">
              {result.jobId
                ? `Job đã tạo (${result.jobId}) với trạng thái "${result.status}". Bấm nút "Poll Job" ở góc phải để lấy kết quả khi render xong.`
                : "API trả về JSON không có URL ảnh/video trực tiếp — kiểm tra Raw JSON bên dưới."}
            </div>
          )}

          <details className="border border-main bg-secondary/10 p-2">
            <summary className="cursor-pointer text-[10px] font-semibold text-muted">
              Raw JSON ({result.endpoint})
            </summary>
            <pre className="mt-2 max-h-60 overflow-auto text-[10px] text-muted">
              {formatJsonSafe(result.raw)}
            </pre>
          </details>
        </div>
      ) : (
        <p className="text-[11px] text-muted">
          Nhập API Key và cấu hình model/endpoint ở cột trái, sau đó bấm tạo để kiểm tra phản hồi thực tế.
        </p>
      )}
    </div>
  );
}
