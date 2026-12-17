"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Camera,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Clapperboard,
    Copy,
    Download,
    FileText,
    Film,
    Image as ImageIcon,
    Loader2,
    MessageSquareText,
    Mic,
    Music2,
    Play,
    RefreshCw,
    Save,
    Search,
    Sparkles,
    Square,
    Terminal,
    Trash2,
    Volume2,
    X,
} from "lucide-react";

import type { LeftbarNavItem } from "@/components/layout/types";
import type {
    AnimatedShortEpisode,
    AnimatedShortShot,
    AnimatedShortThumbnailItem,
} from "@/lib/animated-shorts/repository";
import type {
    AnimatedShortAction,
    AnimatedShortJobState,
    AnimatedShortRenderQuality,
} from "@/lib/animated-shorts/runner";
import type { RenderQueueSnapshot } from "@/lib/animated-shorts/queue";
import {
    StyleSkillsGallery,
    type StyleSkillItem,
} from "@/features/animated-shorts/style-skills-gallery";
import {
    getNavigableShotIds,
    stepLightboxSheet,
    stepLightboxShotId,
} from "@/features/animated-shorts/lightbox-navigation";
import { readRemoteVipWorkerBrowserConfig } from "@/lib/workspace/remote-vip-worker-config";

type AnimatedShortsPanelProps = {
    section: LeftbarNavItem;
};

type ActiveTab =
    | "stills"
    | "media"
    | "shots"
    | "story"
    | "packaging"
    | "thumbnails";
type LeftSidebarTab = "episodes" | "kho";

const VOICE_OPTIONS = [
    {
        value: "zerotts:1.zip",
        label: "ZeroTTS Clone — 1 (ZIP) · Chuẩn Voice Lab",
    },
    { value: "zerotts:2.zip", label: "ZeroTTS Clone — 2 (ZIP)" },
    { value: "zerotts:maichi", label: "ZeroTTS — Mai Chi" },
    {
        value: "piper:duyoryx3175.onnx",
        label: "Piper VI — duyoryx3175 (Nhanh)",
    },
    { value: "piper:model.onnx", label: "Piper VI — model (Nhanh)" },
    { value: "am_michael", label: "Kokoro EN — am_michael" },
    { value: "am_adam", label: "Kokoro EN — am_adam" },
    { value: "af_heart", label: "Kokoro EN — af_heart" },
    { value: "af_bella", label: "Kokoro EN — af_bella" },
    { value: "bf_emma", label: "Kokoro EN — bf_emma" },
    { value: "bm_george", label: "Kokoro EN — bm_george" },
];

export function AnimatedShortsPanel({ section }: AnimatedShortsPanelProps) {
    const Icon = section.icon ?? Clapperboard;
    const [leftTab, setLeftTab] = useState<LeftSidebarTab>("episodes");
    const [episodes, setEpisodes] = useState<AnimatedShortEpisode[]>([]);
    const [styleSkills, setStyleSkills] = useState<StyleSkillItem[]>([]);
    const [loadingStyles, setLoadingStyles] = useState(true);
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<ActiveTab>("stills");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingEpisodeId, setDeletingEpisodeId] = useState<string | null>(
        null,
    );
    const [deletingStyleId, setDeletingStyleId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);

    // Studio pipeline controls (Default locked to /zerotts-voice-lab: 1.zip @ 1.20x)
    const [voiceName, setVoiceName] = useState("zerotts:1.zip");
    const [voiceSpeed, setVoiceSpeed] = useState("1.20");
    const [renderQuality, setRenderQuality] =
        useState<AnimatedShortRenderQuality>("balanced");
    const [job, setJob] = useState<AnimatedShortJobState | null>(null);
    const [stopping, setStopping] = useState(false);
    const [mediaRevision, setMediaRevision] = useState(0);
    const [lightboxShot, setLightboxShot] = useState<number | null>(null);
    const [lightboxSheet, setLightboxSheet] = useState<number | null>(null);
    const [lightboxThumbnail, setLightboxThumbnail] =
        useState<AnimatedShortThumbnailItem | null>(null);
    const [copiedStyleId, setCopiedStyleId] = useState<string | null>(null);
    const [showIndividualStills, setShowIndividualStills] = useState(true);
    const [remoteWorkerUrl, setRemoteWorkerUrl] = useState("");
    const [remoteWorkerToken, setRemoteWorkerToken] = useState("");
    const [useRemoteEc2, setUseRemoteEc2] = useState(true);
    const [renderQueue, setRenderQueue] = useState<RenderQueueSnapshot | null>(
        null,
    );
    const [queuePickerOpen, setQueuePickerOpen] = useState(false);
    const [queueActionMode, setQueueActionMode] = useState<"voice" | "render">(
        "voice",
    );
    const [selectedQueueIds, setSelectedQueueIds] = useState<string[]>([]);
    const [queueBusy, setQueueBusy] = useState(false);
    const [episodeQuery, setEpisodeQuery] = useState("");

    useEffect(() => {
        const syncRemoteConfig = () => {
            const cfg = readRemoteVipWorkerBrowserConfig();
            setRemoteWorkerUrl(cfg.endpoint.trim());
            setRemoteWorkerToken(cfg.token.trim());
        };
        syncRemoteConfig();
        window.addEventListener("focus", syncRemoteConfig);
        window.addEventListener("storage", syncRemoteConfig);
        const timer = window.setInterval(syncRemoteConfig, 2500);
        return () => {
            window.removeEventListener("focus", syncRemoteConfig);
            window.removeEventListener("storage", syncRemoteConfig);
            window.clearInterval(timer);
        };
    }, []);

    // Editable draft states
    const [draftShots, setDraftShots] = useState<AnimatedShortShot[]>([]);
    const [draftStory, setDraftStory] = useState("");
    const [draftSound, setDraftSound] = useState("");
    const [draftUpload, setDraftUpload] = useState("");

    const syncDrafts = useCallback((ep: AnimatedShortEpisode | undefined) => {
        if (!ep) return;
        setDraftShots(ep.shots.map((s) => ({ ...s })));
        setDraftStory(ep.story);
        setDraftSound(ep.sound ? JSON.stringify(ep.sound, null, 2) : "{}");
        setDraftUpload(ep.upload);
    }, []);

    const loadEpisodes = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/animated-shorts/episodes", {
                cache: "no-store",
            });
            const data = (await res.json()) as {
                ok: boolean;
                episodes?: AnimatedShortEpisode[];
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(
                    data.error || "Không thể tải danh sách tập phim.",
                );
            }
            const list = data.episodes ?? [];
            setEpisodes(list);
            setSelectedId((prev) => {
                const nextId =
                    prev && list.some((e) => e.id === prev)
                        ? prev
                        : (list.find((e) => e.hasVideo)?.id ??
                          list[0]?.id ??
                          null);
                const found = list.find((e) => e.id === nextId);
                syncDrafts(found);
                return nextId;
            });
            setMediaRevision((r) => r + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Lỗi tải dữ liệu.");
        } finally {
            setLoading(false);
        }
    }, [syncDrafts]);

    useEffect(() => {
        let cancelled = false;
        let lastSuccessCount = -1;
        const pollQueue = async () => {
            try {
                const res = await fetch("/api/animated-shorts/queue", {
                    cache: "no-store",
                });
                const data = (await res.json()) as {
                    ok?: boolean;
                    queue?: RenderQueueSnapshot;
                };
                if (cancelled || !data.ok || !data.queue) return;
                setRenderQueue(data.queue);
                if (
                    lastSuccessCount >= 0 &&
                    data.queue.counts.success > lastSuccessCount
                ) {
                    void loadEpisodes();
                }
                lastSuccessCount = data.queue.counts.success;
            } catch {
                // ignore transient queue polling error
            }
        };
        void pollQueue();
        const interval = window.setInterval(() => void pollQueue(), 2500);
        return () => {
            cancelled = true;
            window.clearInterval(interval);
        };
    }, [loadEpisodes]);

    useEffect(() => {
        void loadEpisodes();
    }, [loadEpisodes]);

    useEffect(() => {
        let active = true;
        setLoadingStyles(true);
        fetch("/api/animated-shorts/styles", { cache: "no-store" })
            .then((res) => res.json())
            .then((data: { ok?: boolean; styles?: StyleSkillItem[] }) => {
                if (active && data.ok && Array.isArray(data.styles)) {
                    setStyleSkills(data.styles);
                }
            })
            .catch(() => {})
            .finally(() => {
                if (active) setLoadingStyles(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const selected = episodes.find((e) => e.id === selectedId);
    const navigableShotIds = selected
        ? getNavigableShotIds(selected.shots, selected.stillShotIds)
        : [];
    const activeLightboxShotMeta =
        selected && lightboxShot !== null
            ? selected.shots.find((s) => s.id === lightboxShot)
            : undefined;
    const activeLightboxShotPosition =
        lightboxShot !== null ? navigableShotIds.indexOf(lightboxShot) : -1;

    useEffect(() => {
        if (!selected || (lightboxShot === null && lightboxSheet === null)) {
            return;
        }
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setLightboxShot(null);
                setLightboxSheet(null);
                return;
            }
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                if (lightboxShot !== null && navigableShotIds.length > 1) {
                    setLightboxShot((prev) =>
                        prev === null
                            ? prev
                            : stepLightboxShotId(navigableShotIds, prev, -1),
                    );
                } else if (
                    lightboxSheet !== null &&
                    selected.previewSheetCount > 1
                ) {
                    setLightboxSheet((prev) =>
                        prev === null
                            ? prev
                            : stepLightboxSheet(
                                  selected.previewSheetCount,
                                  prev,
                                  -1,
                              ),
                    );
                }
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                if (lightboxShot !== null && navigableShotIds.length > 1) {
                    setLightboxShot((prev) =>
                        prev === null
                            ? prev
                            : stepLightboxShotId(navigableShotIds, prev, 1),
                    );
                } else if (
                    lightboxSheet !== null &&
                    selected.previewSheetCount > 1
                ) {
                    setLightboxSheet((prev) =>
                        prev === null
                            ? prev
                            : stepLightboxSheet(
                                  selected.previewSheetCount,
                                  prev,
                                  1,
                              ),
                    );
                }
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selected, lightboxShot, lightboxSheet, navigableShotIds]);

    // Poll active job for the selected episode
    useEffect(() => {
        if (!selectedId) return;
        let cancelled = false;

        const checkJob = async () => {
            try {
                const res = await fetch(
                    `/api/animated-shorts/episodes/${selectedId}/run`,
                    { cache: "no-store" },
                );
                const data = (await res.json()) as {
                    ok: boolean;
                    job?: AnimatedShortJobState | null;
                };
                if (cancelled || !data.ok) return;
                setJob((prev) => {
                    const next = data.job ?? null;
                    if (
                        prev?.status === "running" &&
                        next &&
                        next.status !== "running"
                    ) {
                        void loadEpisodes();
                    }
                    return next;
                });
            } catch {
                // ignore transient polling errors
            }
        };

        void checkJob();
        const interval = setInterval(() => {
            void checkJob();
        }, 2000);

        return () => {
            cancelled = true;
            clearInterval(interval);
        };
    }, [selectedId, loadEpisodes]);

    const handleDeleteEpisode = async (ep: AnimatedShortEpisode) => {
        const confirmed = window.confirm(
            `Xóa sạch tập "${ep.id}" (${ep.title})?\n\nSẽ xóa vĩnh viễn:\n- episodes/${ep.id} (kịch bản, stills, video MP4)\n- public/${ep.id} (voice.wav, mix.wav, ảnh nền)\n- src/${ep.id} (code tập phim) & gỡ khỏi Root.tsx\n- out/bundle_${ep.id}\n\nCác tập khác không bị ảnh hưởng.`,
        );
        if (!confirmed) return;

        setDeletingEpisodeId(ep.id);
        setError(null);
        setNotice(null);
        try {
            const res = await fetch(
                `/api/animated-shorts/episodes/${encodeURIComponent(ep.id)}`,
                { method: "DELETE" },
            );
            const data = (await res.json()) as {
                ok?: boolean;
                error?: string;
                removedPaths?: string[];
            };
            if (!res.ok || !data.ok) {
                throw new Error(data.error || "Không thể xóa tập phim.");
            }
            setJob(null);
            setNotice(
                `Đã xóa sạch tập ${ep.id} (${(data.removedPaths ?? []).join(", ") || "đã dọn xong"}).`,
            );
            await loadEpisodes();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Lỗi khi xóa tập phim.",
            );
        } finally {
            setDeletingEpisodeId(null);
        }
    };

    const handleDeleteSkill = async (styleId: string) => {
        const confirmed = window.confirm(
            `Xóa Skill "${styleId}" khỏi .agents/skills/${styleId}?\n\nCác tập phim hiện có không bị ảnh hưởng.`,
        );
        if (!confirmed) return;

        setDeletingStyleId(styleId);
        setError(null);
        setNotice(null);
        try {
            const res = await fetch(
                `/api/animated-shorts/styles/${encodeURIComponent(styleId)}`,
                { method: "DELETE" },
            );
            const data = (await res.json()) as {
                ok?: boolean;
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(data.error || "Không thể xóa skill.");
            }
            setStyleSkills((prev) => prev.filter((s) => s.id !== styleId));
            setSelectedStyleId((prev) => (prev === styleId ? null : prev));
            setNotice(`Đã xóa skill ${styleId}.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Lỗi khi xóa skill.");
        } finally {
            setDeletingStyleId(null);
        }
    };

    const handleSelectEpisode = (ep: AnimatedShortEpisode) => {
        setSelectedId(ep.id);
        syncDrafts(ep);
        setJob(null);
        setNotice(null);
        setError(null);
    };

    const handleRunAction = async (
        action: AnimatedShortAction,
        options?: {
            voice?: string;
            speed?: number;
            shotIds?: number[];
            quality?: AnimatedShortRenderQuality;
        },
    ) => {
        if (!selected) return;
        setError(null);
        setNotice(null);
        try {
            const latestRemote = readRemoteVipWorkerBrowserConfig();
            const activeRemoteUrl =
                useRemoteEc2 && latestRemote.endpoint.trim()
                    ? latestRemote.endpoint.trim()
                    : "";
            const activeRemoteToken =
                useRemoteEc2 && latestRemote.token.trim()
                    ? latestRemote.token.trim()
                    : "";
            const mergedOptions = {
                ...options,
                ...(activeRemoteUrl
                    ? {
                          remoteEndpoint: activeRemoteUrl,
                          ...(activeRemoteToken
                              ? { remoteToken: activeRemoteToken }
                              : {}),
                      }
                    : {}),
            };
            const res = await fetch(
                `/api/animated-shorts/episodes/${selected.id}/run`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ action, options: mergedOptions }),
                },
            );
            const data = (await res.json()) as {
                ok: boolean;
                job?: AnimatedShortJobState;
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(data.error || `Không thể chạy lệnh ${action}.`);
            }
            if (data.job) {
                setJob(data.job);
            }
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Không thể chạy lệnh.",
            );
        }
    };

    const handleToggleQueueEpisode = (epId: string) => {
        setSelectedQueueIds((prev) =>
            prev.includes(epId)
                ? prev.filter((id) => id !== epId)
                : [...prev, epId],
        );
    };

    const handleEnqueueEpisodes = async (
        episodeIds: string[],
        overrideAction?: "voice" | "render",
    ) => {
        if (episodeIds.length === 0) return;
        const targetAction = overrideAction ?? queueActionMode;
        setQueueBusy(true);
        setError(null);
        setNotice(null);
        try {
            const latestRemote = readRemoteVipWorkerBrowserConfig();
            const activeRemoteUrl =
                useRemoteEc2 && latestRemote.endpoint.trim()
                    ? latestRemote.endpoint.trim()
                    : "";
            const activeRemoteToken =
                useRemoteEc2 && latestRemote.token.trim()
                    ? latestRemote.token.trim()
                    : "";
            const res = await fetch("/api/animated-shorts/queue", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    episodeIds,
                    action: targetAction,
                    quality: renderQuality,
                    voice: voiceName,
                    speed: Number(voiceSpeed) || 1.2,
                    ...(activeRemoteUrl
                        ? {
                              remoteEndpoint: activeRemoteUrl,
                              ...(activeRemoteToken
                                  ? { remoteToken: activeRemoteToken }
                                  : {}),
                          }
                        : {}),
                }),
            });
            const data = (await res.json()) as {
                ok?: boolean;
                addedCount?: number;
                queue?: RenderQueueSnapshot;
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(
                    data.error || "Không thể thêm tập vào hàng đợi.",
                );
            }
            if (data.queue) setRenderQueue(data.queue);
            setSelectedQueueIds([]);
            setQueuePickerOpen(false);
            setNotice(
                `Đã thêm ${data.addedCount ?? episodeIds.length} tập vào hàng đợi ${targetAction === "voice" ? "Tạo Voice" : "Render MP4"} liên tục (${activeRemoteUrl ? "EC2" : "Local Mac"}).`,
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Lỗi khi thêm vào hàng đợi.",
            );
        } finally {
            setQueueBusy(false);
        }
    };

    const handleCancelQueue = async (opts?: {
        itemId?: string;
        clearFinished?: boolean;
    }) => {
        setQueueBusy(true);
        try {
            const params = new URLSearchParams();
            if (opts?.itemId) params.set("itemId", opts.itemId);
            if (opts?.clearFinished) params.set("clearFinished", "1");
            const qs = params.toString();
            const res = await fetch(
                `/api/animated-shorts/queue${qs ? `?${qs}` : ""}`,
                { method: "DELETE" },
            );
            const data = (await res.json()) as {
                ok?: boolean;
                queue?: RenderQueueSnapshot;
            };
            if (data.ok && data.queue) {
                setRenderQueue(data.queue);
            }
        } finally {
            setQueueBusy(false);
        }
    };

    const handleStopJob = async () => {
        if (!selected) return;
        setStopping(true);
        setError(null);
        try {
            const res = await fetch(
                `/api/animated-shorts/episodes/${selected.id}/run`,
                { method: "DELETE" },
            );
            const data = (await res.json()) as {
                ok: boolean;
                job?: AnimatedShortJobState;
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(data.error || "Không thể dừng job.");
            }
            if (data.job) {
                setJob(data.job);
            }
            setNotice("Đã dừng tiến trình đang chạy.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Lỗi khi dừng job.");
        } finally {
            setStopping(false);
        }
    };

    const handleSave = async (
        payload: {
            shots?: AnimatedShortShot[];
            story?: string;
            sound?: unknown;
            upload?: string;
        },
        successMsg: string,
    ) => {
        if (!selected) return;
        setSaving(true);
        setError(null);
        setNotice(null);
        try {
            const res = await fetch(
                `/api/animated-shorts/episodes/${selected.id}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                },
            );
            const data = (await res.json()) as {
                ok: boolean;
                episode?: AnimatedShortEpisode;
                error?: string;
            };
            if (!res.ok || !data.ok || !data.episode) {
                throw new Error(data.error || "Lưu thất bại.");
            }
            setEpisodes((prev) =>
                prev.map((e) =>
                    e.id === data.episode!.id ? data.episode! : e,
                ),
            );
            syncDrafts(data.episode);
            setNotice(successMsg);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Không thể lưu thay đổi.",
            );
        } finally {
            setSaving(false);
        }
    };

    const handleSaveSoundAndUpload = () => {
        try {
            const parsedSound = JSON.parse(draftSound);
            void handleSave(
                { sound: parsedSound, upload: draftUpload },
                "Đã lưu cấu hình âm thanh và thông tin đóng gói.",
            );
        } catch {
            setError(
                "JSON trong phần cấu hình âm thanh (sound.json) không hợp lệ.",
            );
        }
    };

    const isJobRunning = job?.status === "running";
    const normalizedEpisodeQuery = episodeQuery.trim().toLowerCase();
    const filteredEpisodes = normalizedEpisodeQuery
        ? episodes.filter(
              (ep) =>
                  ep.id.toLowerCase().includes(normalizedEpisodeQuery) ||
                  ep.title.toLowerCase().includes(normalizedEpisodeQuery),
          )
        : episodes;

    return (
        <section className="flex flex-col bg-main border border-main">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-main px-5 py-3">
                <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-muted" />
                    <div>
                        <h1 className="text-[13px] font-semibold tracking-tight text-main">
                            {section.label}
                        </h1>
                        <p className="text-[11px] text-muted">
                            {section.description}
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setQueueActionMode("voice");
                            setQueuePickerOpen((open) =>
                                open && queueActionMode === "voice"
                                    ? false
                                    : true,
                            );
                        }}
                        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                            queuePickerOpen && queueActionMode === "voice"
                                ? "border-accent bg-accent text-white"
                                : "border-main bg-main text-main hover:bg-secondary"
                        }`}
                        title="Chọn nhiều tập để tạo Voice liên tục (tự chạy trên EC2 nếu đã kết nối Server)"
                    >
                        <Mic className="h-3.5 w-3.5" />
                        Tạo Voice (Chọn tập)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setQueueActionMode("render");
                            setQueuePickerOpen((open) =>
                                open && queueActionMode === "render"
                                    ? false
                                    : true,
                            );
                        }}
                        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                            queuePickerOpen && queueActionMode === "render"
                                ? "border-accent bg-accent text-white"
                                : "border-accent bg-accent/10 text-accent hover:bg-accent hover:text-white"
                        }`}
                        title="Chọn nhiều tập để Render MP4 liên tục theo hàng đợi"
                    >
                        <Play className="h-3.5 w-3.5" />
                        Render MP4 (Chọn tập)
                        {renderQueue &&
                        renderQueue.counts.running + renderQueue.counts.queued >
                            0
                            ? ` (${renderQueue.counts.running + renderQueue.counts.queued})`
                            : ""}
                    </button>
                    <button
                        type="button"
                        onClick={() => void loadEpisodes()}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 border border-main bg-main px-3 py-1.5 text-[11px] font-semibold text-main transition-colors hover:bg-secondary disabled:opacity-50"
                    >
                        <RefreshCw
                            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                        />
                        Refresh
                    </button>
                </div>
            </header>

            {queuePickerOpen ? (
                <div className="border-b border-main bg-secondary/25 px-5 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-main">
                            {queueActionMode === "voice"
                                ? `Chọn các tập cần Tạo Voice (${voiceName} · ${voiceSpeed}x) — ${useRemoteEc2 && remoteWorkerUrl ? `chạy trên EC2 (${remoteWorkerUrl.replace(/^https?:\/\//u, "")})` : "chạy Local Mac"}`
                                : `Chọn các tập cần Render MP4 (${renderQuality}) — ${useRemoteEc2 && remoteWorkerUrl ? `chạy trên EC2 (${remoteWorkerUrl.replace(/^https?:\/\//u, "")})` : "chạy Local Mac"}`}
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedQueueIds(
                                        episodes
                                            .filter((e) =>
                                                queueActionMode === "voice"
                                                    ? !e.hasVoice
                                                    : !e.hasVideo,
                                            )
                                            .slice(0, 5)
                                            .map((e) => e.id),
                                    )
                                }
                                className="border border-main bg-main px-2.5 py-1 text-[10px] font-semibold text-muted hover:bg-secondary hover:text-main"
                            >
                                {queueActionMode === "voice"
                                    ? "Chọn nhanh 5 tập chưa có Voice"
                                    : "Chọn nhanh 5 tập chưa có MP4"}
                            </button>
                            <button
                                type="button"
                                disabled={
                                    queueBusy || selectedQueueIds.length === 0
                                }
                                onClick={() =>
                                    void handleEnqueueEpisodes(
                                        selectedQueueIds,
                                        queueActionMode,
                                    )
                                }
                                className="inline-flex items-center gap-1 border border-accent bg-accent px-3 py-1 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                            >
                                {queueActionMode === "voice" ? (
                                    <Mic className="h-3 w-3" />
                                ) : (
                                    <Play className="h-3 w-3" />
                                )}
                                {queueActionMode === "voice"
                                    ? `Tạo Voice (${selectedQueueIds.length} tập)`
                                    : `Render MP4 (${selectedQueueIds.length} tập)`}
                            </button>
                            <button
                                type="button"
                                onClick={() => setQueuePickerOpen(false)}
                                className="border border-main bg-main px-2 py-1 text-[10px] text-muted hover:text-main"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {episodes.map((ep) => {
                            const checked = selectedQueueIds.includes(ep.id);
                            const doneTag =
                                queueActionMode === "voice"
                                    ? ep.hasVoice
                                        ? " · Voice"
                                        : ""
                                    : ep.hasVideo
                                      ? " · MP4"
                                      : "";
                            return (
                                <button
                                    key={`top-qpick-${ep.id}`}
                                    type="button"
                                    onClick={() =>
                                        handleToggleQueueEpisode(ep.id)
                                    }
                                    className={`border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                                        checked
                                            ? "border-accent bg-accent text-white"
                                            : "border-main bg-main text-main hover:bg-secondary"
                                    }`}
                                >
                                    {checked ? "✓ " : ""}
                                    {ep.id}
                                    {doneTag}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : null}

            <div className="flex flex-col gap-4 px-5 py-5">
                {error ? (
                    <div className="border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2.5 text-[12px] font-medium text-[var(--danger-text)]">
                        {error}
                    </div>
                ) : null}

                {notice ? (
                    <div className="flex items-center gap-2 border border-[var(--success-border)] bg-[var(--success-bg)] px-3.5 py-2.5 text-[12px] font-medium text-[var(--success-text)]">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        {notice}
                    </div>
                ) : null}

                <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
                    {/* Left column: 2 tabs (Episodes & Kho) with sticky independent scroll */}
                    <div className="flex flex-col gap-2.5 lg:sticky lg:top-4 lg:col-span-3 lg:max-h-[calc(100vh-140px)]">
                        <div className="grid shrink-0 grid-cols-2 gap-1.5 border-b border-main pb-2">
                            <button
                                type="button"
                                onClick={() => setLeftTab("episodes")}
                                className={`border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                    leftTab === "episodes"
                                        ? "border-accent bg-main text-main"
                                        : "border-main bg-secondary/40 text-muted hover:bg-main hover:text-main"
                                }`}
                            >
                                Episodes ({episodes.length})
                            </button>
                            <button
                                type="button"
                                onClick={() => setLeftTab("kho")}
                                className={`inline-flex items-center justify-center gap-1 border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                    leftTab === "kho"
                                        ? "border-accent bg-main text-main"
                                        : "border-main bg-secondary/40 text-muted hover:bg-main hover:text-main"
                                }`}
                            >
                                <Sparkles className="h-3 w-3" />
                                Kho ({styleSkills.length})
                            </button>
                        </div>

                        {leftTab === "kho" ? (
                            loadingStyles ? (
                                <div className="flex items-center gap-2 border border-main bg-secondary/20 p-4 text-[12px] text-muted">
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    Đang tải kho skill...
                                </div>
                            ) : styleSkills.length === 0 ? (
                                <div className="border border-main bg-secondary/20 p-4 text-[12px] text-muted">
                                    Chưa có skill phong cách nào trong{" "}
                                    <code>.agents/skills/</code>.
                                </div>
                            ) : (
                                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
                                    {styleSkills.map((sk) => {
                                        const isSelected =
                                            selectedStyleId === sk.id;
                                        return (
                                            <button
                                                key={sk.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedStyleId(
                                                        (prev) =>
                                                            prev === sk.id
                                                                ? null
                                                                : sk.id,
                                                    )
                                                }
                                                className={`flex items-center gap-2.5 border p-2 text-left transition-colors ${
                                                    isSelected
                                                        ? "border-accent bg-main text-main"
                                                        : "border-main bg-secondary/25 text-muted hover:bg-main hover:text-main"
                                                }`}
                                            >
                                                {sk.previewUrl ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={sk.previewUrl}
                                                        alt={sk.shortLabel}
                                                        className="h-14 w-9 shrink-0 border border-main object-cover"
                                                    />
                                                ) : null}
                                                <div className="min-w-0 flex-1">
                                                    <div className="truncate text-[11px] font-semibold text-main">
                                                        {sk.shortLabel}
                                                    </div>
                                                    <div className="truncate font-mono text-[10px] text-muted">
                                                        {sk.id}
                                                    </div>
                                                    <div className="mt-0.5 truncate text-[10px] text-emerald-500">
                                                        {sk.speedRating}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )
                        ) : loading ? (
                            <div className="flex items-center gap-2 border border-main bg-secondary/20 p-4 text-[12px] text-muted">
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                Đang tải tập phim...
                            </div>
                        ) : episodes.length === 0 ? (
                            <div className="border border-main bg-secondary/20 p-4 text-[12px] text-muted">
                                Chưa có tập phim nào trong{" "}
                                <code>animated-shorts/episodes/</code>.
                            </div>
                        ) : (
                            <div className="flex min-h-0 flex-1 flex-col gap-2">
                                <div className="relative shrink-0">
                                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                                    <input
                                        type="text"
                                        value={episodeQuery}
                                        onChange={(e) =>
                                            setEpisodeQuery(e.target.value)
                                        }
                                        placeholder="Tìm tập (ep52, tiêu đề...)"
                                        aria-label="Tìm kiếm tập phim"
                                        className="h-8 w-full border border-main bg-secondary/30 pl-8 pr-7 text-[11px] text-main placeholder:text-muted/70 focus:border-accent focus:outline-none"
                                    />
                                    {episodeQuery ? (
                                        <button
                                            type="button"
                                            onClick={() => setEpisodeQuery("")}
                                            aria-label="Xóa từ khóa tìm kiếm"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-main"
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    ) : null}
                                </div>
                                <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
                                    {filteredEpisodes.length === 0 ? (
                                        <div className="border border-main bg-secondary/20 p-3 text-center text-[11px] text-muted">
                                            Không tìm thấy tập nào khớp &ldquo;
                                            {episodeQuery}&rdquo;.
                                        </div>
                                    ) : null}
                                    {filteredEpisodes.map((ep) => {
                                        const isSelected = ep.id === selectedId;
                                        return (
                                            <button
                                                key={ep.id}
                                                type="button"
                                                onClick={() =>
                                                    handleSelectEpisode(ep)
                                                }
                                                className={`flex shrink-0 flex-col gap-1 border p-2.5 text-left transition-colors ${
                                                    isSelected
                                                        ? "border-accent bg-main text-main shadow-sm"
                                                        : "border-main bg-secondary/25 text-muted hover:bg-main hover:text-main"
                                                }`}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="border border-main bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold text-main">
                                                        {ep.id}
                                                    </span>
                                                    <div className="flex items-center gap-1">
                                                        {ep.hasVideo ? (
                                                            <span className="border border-[var(--success-border)] bg-[var(--success-bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--success-text)]">
                                                                MP4
                                                            </span>
                                                        ) : (
                                                            <span className="border border-main bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted">
                                                                Draft
                                                            </span>
                                                        )}
                                                        {ep.stillShotIds
                                                            .length > 0 ? (
                                                            <span className="border border-main bg-main px-1.5 py-0.5 text-[10px] font-medium text-main">
                                                                {
                                                                    ep
                                                                        .stillShotIds
                                                                        .length
                                                                }{" "}
                                                                stills
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                </div>
                                                <div className="line-clamp-2 text-[11.5px] font-semibold leading-snug text-main">
                                                    {ep.title}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-[10.5px] text-muted">
                                                    <span>
                                                        {ep.shotCount} shots
                                                    </span>
                                                    <span>·</span>
                                                    <span>
                                                        {ep.totalSeconds > 0
                                                            ? `${ep.totalSeconds.toFixed(1)}s`
                                                            : "No timing"}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right column: Kho Style Skills OR Selected episode studio */}
                    <div className="flex flex-col gap-4 lg:col-span-9">
                        {leftTab === "kho" ? (
                            <StyleSkillsGallery
                                styles={
                                    selectedStyleId
                                        ? styleSkills.filter(
                                              (s) => s.id === selectedStyleId,
                                          )
                                        : styleSkills
                                }
                                loading={loadingStyles}
                                deletingStyleId={deletingStyleId}
                                onDeleteSkill={(styleId) =>
                                    void handleDeleteSkill(styleId)
                                }
                                onSelectEpisode={(epId) => {
                                    const found = episodes.find(
                                        (e) => e.id === epId,
                                    );
                                    if (found) handleSelectEpisode(found);
                                    else setSelectedId(epId);
                                    setLeftTab("episodes");
                                    setActiveTab("stills");
                                }}
                            />
                        ) : !selected ? (
                            <div className="border border-main bg-secondary/20 p-6 text-center text-[12px] text-muted">
                                Chọn một tập phim bên trái để xem trước ảnh
                                tĩnh, chạy pipeline và render video.
                            </div>
                        ) : (
                            <div className="flex flex-col border border-main bg-secondary/15">
                                {/* Episode Header + Pipeline Action Bar */}
                                <div className="flex flex-col gap-2.5 border-b border-main bg-main px-4 py-3">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-accent">
                                                    {selected.id}
                                                </span>
                                                <span className="text-[11px] text-muted">
                                                    {selected.wordCount} từ ·{" "}
                                                    {selected.shotCount} cảnh
                                                    {selected.totalSeconds > 0
                                                        ? ` · ${selected.totalSeconds.toFixed(1)}s`
                                                        : ""}
                                                    {selected.wordsPerSec > 0
                                                        ? ` · ${selected.wordsPerSec} w/s`
                                                        : ""}
                                                </span>
                                            </div>
                                            <h2 className="mt-1 text-[13px] font-semibold leading-snug text-main">
                                                {selected.title}
                                            </h2>
                                        </div>
                                        <button
                                            type="button"
                                            disabled={
                                                isJobRunning ||
                                                deletingEpisodeId ===
                                                    selected.id
                                            }
                                            onClick={() =>
                                                void handleDeleteEpisode(
                                                    selected,
                                                )
                                            }
                                            className="inline-flex shrink-0 items-center gap-1 border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2 py-1 text-[10px] font-semibold text-[var(--danger-text)] transition-colors hover:bg-[var(--danger-hover-bg)] disabled:opacity-50"
                                            title="Xóa sạch tập này (video, audio, stills, code & Root.tsx)"
                                        >
                                            {deletingEpisodeId ===
                                            selected.id ? (
                                                <Loader2 className="h-3 w-3 animate-spin" />
                                            ) : (
                                                <Trash2 className="h-3 w-3" />
                                            )}
                                            Xóa tập
                                        </button>
                                    </div>

                                    {/* Pipeline Actions — Clean 2-Row Grouped Controls */}
                                    <div className="flex flex-col gap-2 border border-main bg-secondary/20 p-2.5">
                                        {/* Row 1: Voice + Quick Preview */}
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <select
                                                    value={voiceName}
                                                    onChange={(e) =>
                                                        setVoiceName(
                                                            e.target.value,
                                                        )
                                                    }
                                                    disabled={isJobRunning}
                                                    className="max-w-[230px] border border-main bg-main px-2 py-1 text-[11px] font-medium text-main focus:border-accent focus:outline-none"
                                                    aria-label="TTS voice"
                                                >
                                                    {VOICE_OPTIONS.map((v) => (
                                                        <option
                                                            key={v.value}
                                                            value={v.value}
                                                        >
                                                            {v.label}
                                                        </option>
                                                    ))}
                                                </select>
                                                <select
                                                    value={voiceSpeed}
                                                    onChange={(e) =>
                                                        setVoiceSpeed(
                                                            e.target.value,
                                                        )
                                                    }
                                                    disabled={isJobRunning}
                                                    className="border border-main bg-main px-2 py-1 text-[11px] font-medium text-main focus:border-accent focus:outline-none"
                                                    aria-label="Voice speed"
                                                >
                                                    <option value="1.00">
                                                        1.00x
                                                    </option>
                                                    <option value="1.10">
                                                        1.10x
                                                    </option>
                                                    <option value="1.15">
                                                        1.15x
                                                    </option>
                                                    <option value="1.20">
                                                        1.20x
                                                    </option>
                                                </select>
                                                <button
                                                    type="button"
                                                    disabled={isJobRunning}
                                                    onClick={() =>
                                                        void handleRunAction(
                                                            "voice",
                                                            {
                                                                voice: voiceName,
                                                                speed: Number(
                                                                    voiceSpeed,
                                                                ),
                                                            },
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1.5 border border-main bg-main px-2.5 py-1 text-[11px] font-semibold text-main transition-colors hover:bg-secondary disabled:opacity-50"
                                                >
                                                    <Mic className="h-3.5 w-3.5" />
                                                    Tạo Voice
                                                </button>
                                            </div>
                                            <button
                                                type="button"
                                                disabled={isJobRunning}
                                                onClick={() =>
                                                    void handleRunAction(
                                                        "stills",
                                                    )
                                                }
                                                className="inline-flex items-center gap-1.5 border border-main bg-main px-2.5 py-1 text-[11px] font-semibold text-main transition-colors hover:bg-secondary disabled:opacity-50"
                                                title="Tùy chọn: Xuất siêu tốc 2 tấm ảnh gộp (mỗi ảnh 12 cảnh) để duyệt bố cục trước"
                                            >
                                                <Camera className="h-3.5 w-3.5" />
                                                2 Ảnh Preview
                                            </button>
                                        </div>

                                        {/* Row 2: Render MP4 + Target + Queue */}
                                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-main/60 pt-2">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <select
                                                    value={renderQuality}
                                                    onChange={(e) =>
                                                        setRenderQuality(
                                                            e.target
                                                                .value as AnimatedShortRenderQuality,
                                                        )
                                                    }
                                                    disabled={isJobRunning}
                                                    className="border border-main bg-main px-2 py-1 text-[11px] font-medium text-main focus:border-accent focus:outline-none"
                                                    aria-label="Render quality"
                                                >
                                                    <option value="draft">
                                                        Draft (Nhanh &amp; Mát)
                                                    </option>
                                                    <option value="balanced">
                                                        Balanced (Mát M1)
                                                    </option>
                                                    <option value="final">
                                                        Final 1080p (Đẹp nhất)
                                                    </option>
                                                </select>
                                                <button
                                                    type="button"
                                                    disabled={isJobRunning}
                                                    onClick={() =>
                                                        void handleRunAction(
                                                            "render",
                                                            {
                                                                quality:
                                                                    renderQuality,
                                                            },
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                                    title="Chỉ cần có Voice là render được ngay — không bắt buộc Preview hay Nhạc/SFX"
                                                >
                                                    <Play className="h-3.5 w-3.5" />
                                                    {useRemoteEc2 &&
                                                    remoteWorkerUrl
                                                        ? "Render MP4 (EC2)"
                                                        : "Render MP4"}
                                                </button>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {remoteWorkerUrl ? (
                                                    <button
                                                        type="button"
                                                        disabled={isJobRunning}
                                                        onClick={() =>
                                                            setUseRemoteEc2(
                                                                (v) => !v,
                                                            )
                                                        }
                                                        className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold transition-colors disabled:opacity-50 ${
                                                            useRemoteEc2
                                                                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700"
                                                                : "border-main bg-main text-muted hover:bg-secondary hover:text-main"
                                                        }`}
                                                        title={`Chuyển đổi chạy trên EC2 (${remoteWorkerUrl}) hoặc Local Mac`}
                                                    >
                                                        <span
                                                            className={`h-2 w-2 rounded-full ${
                                                                useRemoteEc2
                                                                    ? "bg-emerald-500"
                                                                    : "bg-muted"
                                                            }`}
                                                        />
                                                        {useRemoteEc2
                                                            ? `EC2 · ${remoteWorkerUrl.replace(/^https?:\/\//u, "")}`
                                                            : "Local Mac"}
                                                    </button>
                                                ) : null}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setQueuePickerOpen(
                                                            (v) => !v,
                                                        )
                                                    }
                                                    className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold transition-colors ${
                                                        renderQueue?.running
                                                            ? "border-accent bg-accent/15 text-accent"
                                                            : "border-main bg-main text-main hover:bg-secondary"
                                                    }`}
                                                    title="Xếp nhiều tập vào hàng đợi để chạy liên tục"
                                                >
                                                    <Clapperboard className="h-3.5 w-3.5" />
                                                    Hàng đợi
                                                    {renderQueue &&
                                                    renderQueue.counts.queued +
                                                        renderQueue.counts
                                                            .running >
                                                        0
                                                        ? ` (${renderQueue.counts.running + renderQueue.counts.queued})`
                                                        : ""}
                                                </button>

                                                {isJobRunning ? (
                                                    <button
                                                        type="button"
                                                        disabled={stopping}
                                                        onClick={() =>
                                                            void handleStopJob()
                                                        }
                                                        className="inline-flex items-center gap-1.5 border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)] transition-colors hover:bg-[var(--danger-hover-bg)] disabled:opacity-50"
                                                    >
                                                        <Square className="h-3 w-3 fill-current" />
                                                        {stopping
                                                            ? "Đang dừng..."
                                                            : "Stop"}
                                                    </button>
                                                ) : null}
                                            </div>
                                        </div>
                                    </div>

                                    {queuePickerOpen ||
                                    (renderQueue &&
                                        renderQueue.items.length > 0) ? (
                                        <div className="border border-main bg-main p-2.5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="text-[11px] font-semibold text-main">
                                                    Hàng đợi Render liên tục —
                                                    Xong tập nào tải MP4 về máy
                                                    ngay rồi tự render tập kế
                                                    tiếp
                                                </span>
                                                <div className="flex items-center gap-1.5">
                                                    {selected ? (
                                                        <button
                                                            type="button"
                                                            disabled={queueBusy}
                                                            onClick={() =>
                                                                void handleEnqueueEpisodes(
                                                                    [
                                                                        selected.id,
                                                                    ],
                                                                )
                                                            }
                                                            className="border border-main bg-secondary/40 px-2 py-0.5 text-[10px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                                                        >
                                                            + Render tiếp{" "}
                                                            {selected.id}
                                                        </button>
                                                    ) : null}
                                                    {renderQueue?.running ? (
                                                        <button
                                                            type="button"
                                                            disabled={queueBusy}
                                                            onClick={() =>
                                                                void handleCancelQueue()
                                                            }
                                                            className="border border-red-500/50 bg-red-500/10 px-2 py-0.5 text-[10px] font-semibold text-red-700 hover:bg-red-600 hover:text-white disabled:opacity-50"
                                                        >
                                                            Dừng toàn bộ Queue
                                                        </button>
                                                    ) : renderQueue &&
                                                      renderQueue.items.length >
                                                          0 ? (
                                                        <button
                                                            type="button"
                                                            disabled={queueBusy}
                                                            onClick={() =>
                                                                void handleCancelQueue(
                                                                    {
                                                                        clearFinished: true,
                                                                    },
                                                                )
                                                            }
                                                            className="border border-main bg-main px-2 py-0.5 text-[10px] font-semibold text-muted hover:bg-secondary hover:text-main"
                                                        >
                                                            Xóa lịch sử
                                                        </button>
                                                    ) : null}
                                                </div>
                                            </div>

                                            {queuePickerOpen ? (
                                                <div className="mt-2 flex flex-col gap-2 border-t border-main pt-2">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {episodes.map((ep) => {
                                                            const checked =
                                                                selectedQueueIds.includes(
                                                                    ep.id,
                                                                );
                                                            return (
                                                                <button
                                                                    key={`qpick-${ep.id}`}
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleToggleQueueEpisode(
                                                                            ep.id,
                                                                        )
                                                                    }
                                                                    className={`border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                                                                        checked
                                                                            ? "border-accent bg-accent text-white"
                                                                            : "border-main bg-secondary/25 text-main hover:bg-secondary"
                                                                    }`}
                                                                >
                                                                    {checked
                                                                        ? "✓ "
                                                                        : ""}
                                                                    {ep.id}
                                                                    {ep.hasVideo
                                                                        ? " (MP4)"
                                                                        : ""}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                queueBusy ||
                                                                selectedQueueIds.length ===
                                                                    0
                                                            }
                                                            onClick={() =>
                                                                void handleEnqueueEpisodes(
                                                                    selectedQueueIds,
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1 border border-accent bg-accent px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                                                        >
                                                            <Play className="h-3 w-3" />
                                                            Chạy Queue (
                                                            {
                                                                selectedQueueIds.length
                                                            }{" "}
                                                            tập)
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedQueueIds(
                                                                    episodes
                                                                        .filter(
                                                                            (
                                                                                e,
                                                                            ) =>
                                                                                !e.hasVideo,
                                                                        )
                                                                        .slice(
                                                                            0,
                                                                            5,
                                                                        )
                                                                        .map(
                                                                            (
                                                                                e,
                                                                            ) =>
                                                                                e.id,
                                                                        ),
                                                                )
                                                            }
                                                            className="border border-main bg-main px-2 py-1 text-[10px] font-semibold text-muted hover:bg-secondary hover:text-main"
                                                        >
                                                            Chọn nhanh 5 tập chưa
                                                            có MP4
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : null}

                                            {renderQueue &&
                                            renderQueue.items.length > 0 ? (
                                                <div className="mt-2 flex flex-wrap gap-1.5 border-t border-main pt-2">
                                                    {renderQueue.items.map(
                                                        (item) => (
                                                            <span
                                                                key={item.id}
                                                                className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                                                    item.status ===
                                                                    "running"
                                                                        ? "border-accent bg-accent/15 text-accent"
                                                                        : item.status ===
                                                                            "success"
                                                                          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700"
                                                                          : item.status ===
                                                                              "error"
                                                                            ? "border-red-500/50 bg-red-500/10 text-red-700"
                                                                            : "border-main bg-secondary/30 text-muted"
                                                                }`}
                                                                title={
                                                                    item.error ??
                                                                    `${item.episodeId} · ${item.status}`
                                                                }
                                                            >
                                                                {item.status ===
                                                                "running" ? (
                                                                    <Loader2 className="h-3 w-3 animate-spin" />
                                                                ) : null}
                                                                {item.episodeId}
                                                                <span>
                                                                    {item.status ===
                                                                    "queued"
                                                                        ? "· Chờ"
                                                                        : item.status ===
                                                                            "running"
                                                                          ? "· Đang render"
                                                                          : item.status ===
                                                                              "success"
                                                                            ? "· ✓ Đã tải về"
                                                                            : item.status ===
                                                                                "error"
                                                                              ? "· ✗ Lỗi"
                                                                              : "· Đã dừng"}
                                                                </span>
                                                                {item.status ===
                                                                "queued" ? (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            void handleCancelQueue(
                                                                                {
                                                                                    itemId: item.id,
                                                                                },
                                                                            )
                                                                        }
                                                                        className="ml-0.5 text-muted hover:text-main"
                                                                        title="Gỡ khỏi hàng đợi"
                                                                    >
                                                                        ×
                                                                    </button>
                                                                ) : null}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            ) : null}
                                        </div>
                                    ) : null}

                                    {/* Compact Pipeline Timing Strip */}
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border border-main/70 bg-secondary/15 px-3 py-1.5 text-[11px]">
                                        {(
                                            [
                                                { key: "voice", label: "Voice" },
                                                { key: "stills", label: "Preview" },
                                                { key: "render", label: "Render MP4" },
                                            ] as const
                                        ).map((m) => {
                                            const entry =
                                                selected.metrics?.[m.key];
                                            return (
                                                <div
                                                    key={m.key}
                                                    className="inline-flex items-center gap-1.5"
                                                >
                                                    <span className="text-[10.5px] font-medium text-muted">
                                                        {m.label}:
                                                    </span>
                                                    <span className="font-mono text-[11px] font-semibold text-main">
                                                        {entry
                                                            ? `${(entry.durationMs / 1000).toFixed(1)}s`
                                                            : "—"}
                                                        {entry?.detail ? (
                                                            <span className="ml-1 font-sans text-[10px] font-normal text-muted">
                                                                ({entry.detail})
                                                            </span>
                                                        ) : null}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Live Job Console */}
                                    {job ? (
                                        <div className="border border-main bg-secondary/20 p-2.5">
                                            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                                <div className="flex items-center gap-2 font-semibold text-main">
                                                    {job.status ===
                                                    "running" ? (
                                                        <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                                                    ) : (
                                                        <Terminal className="h-3.5 w-3.5 text-muted" />
                                                    )}
                                                    <span>
                                                        Job:{" "}
                                                        <code>
                                                            {job.action}
                                                        </code>{" "}
                                                        —{" "}
                                                        {job.status ===
                                                        "running"
                                                            ? "Đang chạy..."
                                                            : job.status ===
                                                                "success"
                                                              ? "Hoàn tất"
                                                              : job.status ===
                                                                  "stopped"
                                                                ? "Đã dừng"
                                                                : "Có lỗi"}
                                                    </span>
                                                    <span className="border border-main bg-main px-1.5 py-0.5 font-mono text-[10px] text-main">
                                                        {(
                                                            job.durationMs /
                                                            1000
                                                        ).toFixed(1)}
                                                        s
                                                    </span>
                                                    {job.progress ? (
                                                        <span className="border border-main bg-main px-1.5 py-0.5 font-mono text-[10px] text-accent">
                                                            {job.progress.done}/
                                                            {job.progress.total}{" "}
                                                            {job.progress
                                                                .label ?? ""}
                                                        </span>
                                                    ) : null}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {job.status ===
                                                    "running" ? (
                                                        <button
                                                            type="button"
                                                            disabled={stopping}
                                                            onClick={() =>
                                                                void handleStopJob()
                                                            }
                                                            className="inline-flex items-center gap-1 border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--danger-text)] hover:bg-[var(--danger-hover-bg)]"
                                                        >
                                                            <Square className="h-2.5 w-2.5 fill-current" />
                                                            Stop Job
                                                        </button>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setJob(null)
                                                            }
                                                            className="text-[10px] text-muted hover:text-main"
                                                        >
                                                            Ẩn log
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            {job.progress &&
                                            job.progress.total > 0 ? (
                                                <div className="mb-1.5 h-1.5 w-full overflow-hidden bg-secondary">
                                                    <div
                                                        className="h-full bg-accent transition-all"
                                                        style={{
                                                            width: `${Math.min(100, Math.round((job.progress.done / job.progress.total) * 100))}%`,
                                                        }}
                                                    />
                                                </div>
                                            ) : null}
                                            <pre className="max-h-32 overflow-y-auto border border-main bg-main p-2 font-mono text-[10px] leading-relaxed text-muted">
                                                {job.logs
                                                    .slice(-12)
                                                    .join("\n") ||
                                                    "Starting..."}
                                            </pre>
                                        </div>
                                    ) : null}

                                    {/* Tabs */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {(
                                            [
                                                {
                                                    id: "stills",
                                                    label: `Preview Gộp (${selected.previewSheetCount} ảnh · ${selected.stillShotIds.length}/${selected.shotCount} cảnh)`,
                                                    icon: Camera,
                                                },
                                                {
                                                    id: "media",
                                                    label: "Video & Voice",
                                                    icon: Film,
                                                },
                                                {
                                                    id: "shots",
                                                    label: `Thoại & Timing (${selected.shotCount})`,
                                                    icon: MessageSquareText,
                                                },
                                                {
                                                    id: "story",
                                                    label: "Kịch bản (story.md)",
                                                    icon: FileText,
                                                },
                                                {
                                                    id: "packaging",
                                                    label: "Âm thanh & Đóng gói",
                                                    icon: Music2,
                                                },
                                                {
                                                    id: "thumbnails",
                                                    label: `Thumbnail & YouTube (${selected.thumbnails?.length ?? 0})`,
                                                    icon: ImageIcon,
                                                },
                                            ] as const
                                        ).map((tab) => {
                                            const TabIcon = tab.icon;
                                            const active = activeTab === tab.id;
                                            return (
                                                <button
                                                    key={tab.id}
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveTab(tab.id)
                                                    }
                                                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                                                        active
                                                            ? "border-main bg-main text-main"
                                                            : "border-main bg-secondary text-muted hover:bg-main hover:text-main"
                                                    }`}
                                                >
                                                    <TabIcon className="h-3.5 w-3.5" />
                                                    {tab.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Tab Body */}
                                <div className="p-4">
                                    {/* Tab 1: Fast 2-Sheet Contact Preview + Optional Individual Shots */}
                                    {activeTab === "stills" ? (
                                        <div className="flex flex-col gap-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-[11px] text-muted">
                                                    Xem nhanh toàn bộ tập phim qua{" "}
                                                    <strong className="text-main">
                                                        2 tấm ảnh gộp (mỗi ảnh 12 cảnh)
                                                    </strong>
                                                    . Bước này là tùy chọn — bạn có thể bấm{" "}
                                                    <strong className="text-main">
                                                        Render Video MP4
                                                    </strong>{" "}
                                                    ngay khi có Voice mà không cần chạy Preview hay Nhạc/SFX.
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowIndividualStills(
                                                            (v) => !v,
                                                        )
                                                    }
                                                    className="border border-main bg-main px-2.5 py-1 text-[10px] font-semibold text-main hover:bg-secondary"
                                                >
                                                    {showIndividualStills
                                                        ? "Ẩn danh sách lẻ từng cảnh"
                                                        : `Xem / sửa lẻ từng cảnh (${selected.stillShotIds.length}/${selected.shotCount})`}
                                                </button>
                                            </div>

                                            {selected.previewSheetCount > 0 ? (
                                                <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                                                    {Array.from(
                                                        {
                                                            length: selected.previewSheetCount,
                                                        },
                                                        (_, i) => i + 1,
                                                    ).map((sheetNum) => {
                                                        const sheetUrl = `/api/animated-shorts/media/${selected.id}/still?sheet=${sheetNum}&v=${mediaRevision}`;
                                                        const startShot =
                                                            (sheetNum - 1) *
                                                                12 +
                                                            1;
                                                        const endShot =
                                                            Math.min(
                                                                selected.shotCount,
                                                                sheetNum * 12,
                                                            );
                                                        return (
                                                            <div
                                                                key={sheetNum}
                                                                className="flex flex-col border border-main bg-main"
                                                            >
                                                                <div className="flex items-center justify-between border-b border-main bg-secondary/25 px-3 py-1.5 text-[11px]">
                                                                    <span className="font-semibold text-main">
                                                                        Ảnh Preview{" "}
                                                                        {
                                                                            sheetNum
                                                                        }
                                                                        /
                                                                        {
                                                                            selected.previewSheetCount
                                                                        }{" "}
                                                                        (Cảnh{" "}
                                                                        {String(
                                                                            startShot,
                                                                        ).padStart(
                                                                            2,
                                                                            "0",
                                                                        )}
                                                                        –
                                                                        {String(
                                                                            endShot,
                                                                        ).padStart(
                                                                            2,
                                                                            "0",
                                                                        )}
                                                                        )
                                                                    </span>
                                                                    <span className="text-[10px] text-accent">
                                                                        Bấm ảnh để phóng to
                                                                    </span>
                                                                </div>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setLightboxSheet(
                                                                            sheetNum,
                                                                        )
                                                                    }
                                                                    className="group relative w-full overflow-hidden bg-black text-left"
                                                                >
                                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                    <img
                                                                        src={
                                                                            sheetUrl
                                                                        }
                                                                        alt={`Preview Sheet ${sheetNum}`}
                                                                        className="w-full object-contain transition-transform group-hover:scale-[1.01]"
                                                                    />
                                                                </button>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-main bg-main p-6 text-center text-[11px] text-muted">
                                                    <span>
                                                        Chưa có 2 tấm ảnh Preview gộp cho tập{" "}
                                                        <strong className="text-main">
                                                            {selected.id}
                                                        </strong>
                                                        .
                                                    </span>
                                                    <button
                                                        type="button"
                                                        disabled={isJobRunning}
                                                        onClick={() =>
                                                            void handleRunAction(
                                                                "stills",
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1.5 border border-main bg-secondary/40 px-3 py-1.5 text-[11px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                                                    >
                                                        <Camera className="h-3.5 w-3.5" />
                                                        Tạo Nhanh 2 Ảnh Preview (~12s)
                                                    </button>
                                                </div>
                                            )}

                                            {showIndividualStills ? (
                                                <div className="grid grid-cols-1 gap-3 border-t border-main pt-3 sm:grid-cols-2 lg:grid-cols-3">
                                                    {selected.shots.map(
                                                        (shot) => {
                                                            const hasStill =
                                                                selected.stillShotIds.includes(
                                                                    shot.id,
                                                                );
                                                            const timingSpan =
                                                                selected.timing?.shots.find(
                                                                    (t) =>
                                                                        t.id ===
                                                                        shot.id,
                                                                );
                                                            const stillUrl = `/api/animated-shorts/media/${selected.id}/still?shot=${shot.id}&v=${mediaRevision}`;
                                                            return (
                                                                <div
                                                                    key={
                                                                        shot.id
                                                                    }
                                                                    className="flex flex-col border border-main bg-main"
                                                                >
                                                                    <div className="flex items-center justify-between border-b border-main bg-secondary/25 px-2.5 py-1.5 text-[10px]">
                                                                        <span className="font-mono font-semibold text-main">
                                                                            Shot
                                                                            #
                                                                            {
                                                                                shot.id
                                                                            }
                                                                        </span>
                                                                        <span className="font-mono text-muted">
                                                                            {timingSpan
                                                                                ? `${timingSpan.start.toFixed(1)}s–${timingSpan.end.toFixed(1)}s`
                                                                                : "—"}
                                                                        </span>
                                                                    </div>

                                                                    {hasStill ? (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                setLightboxShot(
                                                                                    shot.id,
                                                                                )
                                                                            }
                                                                            className="group relative aspect-video max-h-56 w-full overflow-hidden bg-black text-left"
                                                                        >
                                                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                            <img
                                                                                src={
                                                                                    stillUrl
                                                                                }
                                                                                alt={`Shot ${shot.id}`}
                                                                                className="h-full w-full object-contain transition-transform group-hover:scale-[1.02]"
                                                                            />
                                                                        </button>
                                                                    ) : (
                                                                        <div className="flex h-36 flex-col items-center justify-center gap-2 bg-secondary/20 p-3 text-center text-[11px] text-muted">
                                                                            <span>
                                                                                Chưa
                                                                                render
                                                                                ảnh
                                                                                tĩnh
                                                                            </span>
                                                                            <button
                                                                                type="button"
                                                                                disabled={
                                                                                    isJobRunning
                                                                                }
                                                                                onClick={() =>
                                                                                    void handleRunAction(
                                                                                        "stills",
                                                                                        {
                                                                                            shotIds:
                                                                                                [
                                                                                                    shot.id,
                                                                                                ],
                                                                                        },
                                                                                    )
                                                                                }
                                                                                className="border border-main bg-main px-2.5 py-1 text-[10px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                                                                            >
                                                                                Render
                                                                                Still
                                                                                #
                                                                                {
                                                                                    shot.id
                                                                                }
                                                                            </button>
                                                                        </div>
                                                                    )}

                                                                    <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
                                                                        <p className="line-clamp-3 text-[11px] leading-snug text-main">
                                                                            {
                                                                                shot.text
                                                                            }
                                                                        </p>
                                                                        {hasStill ? (
                                                                            <button
                                                                                type="button"
                                                                                disabled={
                                                                                    isJobRunning
                                                                                }
                                                                                onClick={() =>
                                                                                    void handleRunAction(
                                                                                        "stills",
                                                                                        {
                                                                                            shotIds:
                                                                                                [
                                                                                                    shot.id,
                                                                                                ],
                                                                                        },
                                                                                    )
                                                                                }
                                                                                className="w-full border border-main bg-secondary px-2 py-1 text-[10px] font-semibold text-muted transition-colors hover:bg-main hover:text-main disabled:opacity-50"
                                                                            >
                                                                                Re-render
                                                                                Still
                                                                                #
                                                                                {
                                                                                    shot.id
                                                                                }
                                                                            </button>
                                                                        ) : null}
                                                                    </div>
                                                                </div>
                                                            );
                                                        },
                                                    )}
                                                </div>
                                            ) : null}
                                        </div>
                                    ) : null}

                                    {/* Tab 2: Video & Voice */}
                                    {activeTab === "media" ? (
                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div className="flex flex-col gap-2">
                                                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                                                    Video thành phẩm (MP4)
                                                </p>
                                                {selected.hasVideo ? (
                                                    <div className="border border-main bg-black">
                                                        <video
                                                            key={`${selected.id}-${mediaRevision}`}
                                                            controls
                                                            preload="metadata"
                                                            className="mx-auto max-h-[480px] w-full object-contain"
                                                            src={`/api/animated-shorts/media/${selected.id}/video?v=${mediaRevision}`}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="flex h-60 flex-col items-center justify-center gap-3 border border-dashed border-main bg-main p-4 text-center text-[11px] text-muted">
                                                        <span>
                                                            Tập{" "}
                                                            <strong>
                                                                {selected.id}
                                                            </strong>{" "}
                                                            chưa có file MP4.
                                                        </span>
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                isJobRunning
                                                            }
                                                            onClick={() =>
                                                                void handleRunAction(
                                                                    "render",
                                                                )
                                                            }
                                                            className="border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-50"
                                                        >
                                                            Render Video MP4
                                                            ngay
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-3">
                                                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                                                    Các kênh Audio (WAV)
                                                </p>

                                                <div className="border border-main bg-main p-3">
                                                    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-main">
                                                        <Volume2 className="h-3.5 w-3.5 text-accent" />
                                                        Mix hoàn chỉnh (Voice +
                                                        Music + SFX)
                                                    </div>
                                                    {selected.hasMix ? (
                                                        <audio
                                                            key={`${selected.id}-mix-${mediaRevision}`}
                                                            controls
                                                            className="w-full"
                                                            src={`/api/animated-shorts/media/${selected.id}/mix?v=${mediaRevision}`}
                                                        />
                                                    ) : (
                                                        <div className="text-[11px] text-muted">
                                                            Chưa có mix.wav
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="border border-main bg-main p-3">
                                                    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-main">
                                                        <Volume2 className="h-3.5 w-3.5 text-muted" />
                                                        Giọng đọc gốc (Voice
                                                        Only)
                                                    </div>
                                                    {selected.hasVoice ? (
                                                        <audio
                                                            key={`${selected.id}-voice-${mediaRevision}`}
                                                            controls
                                                            className="w-full"
                                                            src={`/api/animated-shorts/media/${selected.id}/voice?v=${mediaRevision}`}
                                                        />
                                                    ) : (
                                                        <div className="text-[11px] text-muted">
                                                            Chưa có voice.wav
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="border border-main bg-main p-3">
                                                    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-main">
                                                        <Music2 className="h-3.5 w-3.5 text-muted" />
                                                        Nhạc nền & SFX (Bed
                                                        Only)
                                                    </div>
                                                    {selected.hasBed ? (
                                                        <audio
                                                            key={`${selected.id}-bed-${mediaRevision}`}
                                                            controls
                                                            className="w-full"
                                                            src={`/api/animated-shorts/media/${selected.id}/bed?v=${mediaRevision}`}
                                                        />
                                                    ) : (
                                                        <div className="text-[11px] text-muted">
                                                            Chưa có bed.wav
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ) : null}

                                    {/* Tab 3: Shots & Timing */}
                                    {activeTab === "shots" ? (
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-[11px] text-muted">
                                                    Chỉnh sửa câu thoại hiển thị
                                                    (<code>text</code>) hoặc
                                                    cách phát âm TTS (
                                                    <code>say</code>) cho từng
                                                    cảnh, sau đó bấm{" "}
                                                    <strong>
                                                        1. Tạo Voice
                                                    </strong>{" "}
                                                    để cập nhật giọng đọc.
                                                </p>
                                                <button
                                                    type="button"
                                                    disabled={saving}
                                                    onClick={() =>
                                                        void handleSave(
                                                            {
                                                                shots: draftShots,
                                                            },
                                                            "Đã lưu danh sách thoại (shots.json).",
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                                >
                                                    <Save className="h-3.5 w-3.5" />
                                                    {saving
                                                        ? "Đang lưu..."
                                                        : "Lưu thoại"}
                                                </button>
                                            </div>

                                            <div className="flex max-h-[520px] flex-col gap-2 overflow-y-auto pr-1">
                                                {draftShots.map((shot, idx) => {
                                                    const timingSpan =
                                                        selected.timing?.shots.find(
                                                            (t) =>
                                                                t.id ===
                                                                shot.id,
                                                        );
                                                    return (
                                                        <div
                                                            key={shot.id}
                                                            className="flex flex-col gap-1.5 border border-main bg-main p-3"
                                                        >
                                                            <div className="flex items-center justify-between text-[11px] text-muted">
                                                                <span className="font-mono font-semibold text-main">
                                                                    Shot #
                                                                    {shot.id}
                                                                </span>
                                                                {timingSpan ? (
                                                                    <span className="font-mono">
                                                                        {timingSpan.start.toFixed(
                                                                            2,
                                                                        )}
                                                                        s →{" "}
                                                                        {timingSpan.end.toFixed(
                                                                            2,
                                                                        )}
                                                                        s (
                                                                        {(
                                                                            timingSpan.end -
                                                                            timingSpan.start
                                                                        ).toFixed(
                                                                            2,
                                                                        )}
                                                                        s)
                                                                    </span>
                                                                ) : (
                                                                    <span>
                                                                        Chưa có
                                                                        timing
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <input
                                                                type="text"
                                                                value={
                                                                    shot.text
                                                                }
                                                                onChange={(
                                                                    e,
                                                                ) => {
                                                                    const val =
                                                                        e.target
                                                                            .value;
                                                                    setDraftShots(
                                                                        (
                                                                            prev,
                                                                        ) =>
                                                                            prev.map(
                                                                                (
                                                                                    item,
                                                                                    i,
                                                                                ) =>
                                                                                    i ===
                                                                                    idx
                                                                                        ? {
                                                                                              ...item,
                                                                                              text: val,
                                                                                          }
                                                                                        : item,
                                                                            ),
                                                                    );
                                                                }}
                                                                placeholder="Câu thoại hiển thị..."
                                                                className="w-full border border-main bg-secondary/40 px-2.5 py-1.5 text-[12px] text-main focus:border-accent focus:outline-none"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={
                                                                    shot.say ??
                                                                    ""
                                                                }
                                                                onChange={(
                                                                    e,
                                                                ) => {
                                                                    const val =
                                                                        e.target
                                                                            .value;
                                                                    setDraftShots(
                                                                        (
                                                                            prev,
                                                                        ) =>
                                                                            prev.map(
                                                                                (
                                                                                    item,
                                                                                    i,
                                                                                ) =>
                                                                                    i ===
                                                                                    idx
                                                                                        ? {
                                                                                              ...item,
                                                                                              say:
                                                                                                  val ||
                                                                                                  undefined,
                                                                                          }
                                                                                        : item,
                                                                            ),
                                                                    );
                                                                }}
                                                                placeholder="Cách phát âm TTS riêng (tùy chọn, vd: sixteen_fifty-nine)..."
                                                                className="w-full border border-main bg-secondary/20 px-2.5 py-1 text-[11px] text-muted focus:border-accent focus:outline-none focus:text-main"
                                                            />
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ) : null}

                                    {/* Tab 4: Story */}
                                    {activeTab === "story" ? (
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-[11px] text-muted">
                                                    Nội dung kịch bản & bảng
                                                    kiểm chứng nguồn (
                                                    <code>story.md</code>).
                                                </p>
                                                <button
                                                    type="button"
                                                    disabled={saving}
                                                    onClick={() =>
                                                        void handleSave(
                                                            {
                                                                story: draftStory,
                                                            },
                                                            "Đã lưu kịch bản (story.md).",
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                                >
                                                    <Save className="h-3.5 w-3.5" />
                                                    {saving
                                                        ? "Đang lưu..."
                                                        : "Lưu kịch bản"}
                                                </button>
                                            </div>
                                            <textarea
                                                value={draftStory}
                                                onChange={(e) =>
                                                    setDraftStory(
                                                        e.target.value,
                                                    )
                                                }
                                                rows={18}
                                                className="w-full border border-main bg-main p-3 font-mono text-[11px] leading-relaxed text-main focus:border-accent focus:outline-none"
                                            />
                                        </div>
                                    ) : null}

                                    {/* Tab 5: Sound & Packaging */}
                                    {activeTab === "packaging" ? (
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-[11px] text-muted">
                                                    Cấu hình nhạc nền / SFX (
                                                    <code>sound.json</code>) và
                                                    gói đăng tải (
                                                    <code>upload.md</code>).
                                                </p>
                                                <button
                                                    type="button"
                                                    disabled={saving}
                                                    onClick={
                                                        handleSaveSoundAndUpload
                                                    }
                                                    className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                                >
                                                    <Save className="h-3.5 w-3.5" />
                                                    {saving
                                                        ? "Đang lưu..."
                                                        : "Lưu cấu hình"}
                                                </button>
                                            </div>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-[11px] font-semibold text-main">
                                                        sound.json
                                                    </label>
                                                    <textarea
                                                        value={draftSound}
                                                        onChange={(e) =>
                                                            setDraftSound(
                                                                e.target.value,
                                                            )
                                                        }
                                                        rows={16}
                                                        className="w-full border border-main bg-main p-3 font-mono text-[11px] leading-relaxed text-main focus:border-accent focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-[11px] font-semibold text-main">
                                                        upload.md (Title,
                                                        Description, Tags,
                                                        Cover)
                                                    </label>
                                                    <textarea
                                                        value={draftUpload}
                                                        onChange={(e) =>
                                                            setDraftUpload(
                                                                e.target.value,
                                                            )
                                                        }
                                                        rows={16}
                                                        className="w-full border border-main bg-main p-3 font-mono text-[11px] leading-relaxed text-main focus:border-accent focus:outline-none"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ) : null}

                                    {/* Tab 6: YouTube Thumbnails & Reusable Styles */}
                                    {activeTab === "thumbnails" ? (
                                        <div className="flex flex-col gap-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-[11px] text-muted">
                                                    Kho{" "}
                                                    <strong className="text-main">
                                                        Thumbnail YouTube 16:9 (1280×720)
                                                    </strong>{" "}
                                                    gắn mã Style cố định (
                                                    <code>S01</code>–<code>S10</code>
                                                    ). Ưng mẫu nào, bấm{" "}
                                                    <strong className="text-main">
                                                        Copy Style
                                                    </strong>{" "}
                                                    để sau này yêu cầu tạo đồng nhất cho các tập khác.
                                                </p>
                                                <span className="font-mono text-[10px] text-muted">
                                                    animated-shorts/episodes/
                                                    {selected.id}/thumbnails/
                                                </span>
                                            </div>

                                            {(selected.thumbnails?.length ?? 0) ===
                                            0 ? (
                                                <div className="border border-dashed border-main bg-main p-6 text-center text-[12px] text-muted">
                                                    Tập{" "}
                                                    <strong className="text-main">
                                                        {selected.id}
                                                    </strong>{" "}
                                                    chưa có thumbnail nào trong{" "}
                                                    <code>
                                                        animated-shorts/episodes/
                                                        {selected.id}/thumbnails/
                                                    </code>
                                                    . Hãy yêu cầu tạo thumbnail theo mã Style bạn thích (VD: <code>S01</code>, <code>S03</code>, <code>S04</code>...).
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                    {selected.thumbnails.map(
                                                        (thumb) => {
                                                            const imgUrl = `/api/animated-shorts/media/${selected.id}/thumbnail?file=${encodeURIComponent(thumb.fileName)}&v=${mediaRevision}`;
                                                            const dlUrl = `/api/animated-shorts/media/${selected.id}/thumbnail?file=${encodeURIComponent(thumb.fileName)}&download=1`;
                                                            const isCopied =
                                                                copiedStyleId ===
                                                                thumb.styleId;
                                                            return (
                                                                <div
                                                                    key={
                                                                        thumb.fileName
                                                                    }
                                                                    className="flex flex-col overflow-hidden border border-main bg-main"
                                                                >
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            setLightboxThumbnail(
                                                                                thumb,
                                                                            )
                                                                        }
                                                                        className="group relative aspect-video w-full overflow-hidden border-b border-main bg-black text-left"
                                                                        title="Bấm để xem phóng to 1280×720"
                                                                    >
                                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                        <img
                                                                            src={
                                                                                imgUrl
                                                                            }
                                                                            alt={
                                                                                thumb.styleName
                                                                            }
                                                                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                                                                        />
                                                                        <span className="absolute left-2 top-2 border border-white/25 bg-black/75 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                                                                            {
                                                                                thumb.styleId
                                                                            }
                                                                        </span>
                                                                    </button>
                                                                    <div className="flex flex-col gap-1.5 p-3">
                                                                        <div className="flex items-start justify-between gap-2">
                                                                            <div className="min-w-0">
                                                                                <div className="truncate text-[12px] font-semibold text-main">
                                                                                    {
                                                                                        thumb.styleName
                                                                                    }
                                                                                </div>
                                                                                <div className="text-[10.5px] font-medium text-accent">
                                                                                    {
                                                                                        thumb.vibe
                                                                                    }
                                                                                </div>
                                                                            </div>
                                                                            <div className="flex shrink-0 items-center gap-1.5">
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => {
                                                                                        void navigator.clipboard?.writeText(
                                                                                            `Làm thumbnail theo style ${thumb.styleName}`,
                                                                                        );
                                                                                        setCopiedStyleId(
                                                                                            thumb.styleId,
                                                                                        );
                                                                                        setTimeout(
                                                                                            () =>
                                                                                                setCopiedStyleId(
                                                                                                    null,
                                                                                                ),
                                                                                            1800,
                                                                                        );
                                                                                    }}
                                                                                    className="inline-flex items-center gap-1 border border-main bg-secondary/40 px-2 py-1 text-[10px] font-semibold text-main hover:bg-secondary"
                                                                                    title="Copy câu lệnh tái sử dụng Style này cho các tập sau"
                                                                                >
                                                                                    <Copy className="h-3 w-3" />
                                                                                    {isCopied
                                                                                        ? "Đã copy"
                                                                                        : `Copy ${thumb.styleId}`}
                                                                                </button>
                                                                                <a
                                                                                    href={
                                                                                        dlUrl
                                                                                    }
                                                                                    download={`${selected.id}_${thumb.fileName}`}
                                                                                    className="inline-flex items-center gap-1 border border-accent bg-accent px-2 py-1 text-[10px] font-semibold text-white hover:opacity-90"
                                                                                    title="Tải ảnh PNG 1280×720 đăng YouTube"
                                                                                >
                                                                                    <Download className="h-3 w-3" />
                                                                                    Tải về
                                                                                </a>
                                                                            </div>
                                                                        </div>
                                                                        {thumb.styleSpec ? (
                                                                            <p className="text-[10.5px] leading-relaxed text-muted">
                                                                                {
                                                                                    thumb.styleSpec
                                                                                }
                                                                            </p>
                                                                        ) : null}
                                                                    </div>
                                                                </div>
                                                            );
                                                        },
                                                    )}
                                                </div>
                                            )}

                                            {/* 10 YouTube Titles */}
                                            {(selected.youtubeTitles?.length ??
                                                0) > 0 ? (
                                                <div className="flex flex-col gap-2.5 border-t border-main pt-4">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <h3 className="text-[12px] font-semibold uppercase tracking-wide text-main">
                                                            10 Mẫu Tiêu Đề YouTube ({selected.youtubeTitles.length})
                                                        </h3>
                                                        <span className="text-[10.5px] text-muted">
                                                            Chuẩn CTR &amp; SEO tiếng Việt · Bấm Copy để dán thẳng vào YouTube Studio
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col gap-1.5">
                                                        {selected.youtubeTitles.map(
                                                            (item) => {
                                                                const copyKey = `title-${item.id}`;
                                                                const isCopied =
                                                                    copiedStyleId ===
                                                                    copyKey;
                                                                return (
                                                                    <div
                                                                        key={
                                                                            item.id
                                                                        }
                                                                        className="flex flex-wrap items-center justify-between gap-2 border border-main bg-main px-3 py-2"
                                                                    >
                                                                        <div className="min-w-0 flex-1">
                                                                            <div className="flex flex-wrap items-center gap-1.5">
                                                                                <span className="border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent">
                                                                                    {
                                                                                        item.id
                                                                                    }
                                                                                </span>
                                                                                <span className="text-[10px] font-semibold text-muted">
                                                                                    {
                                                                                        item.angle
                                                                                    }
                                                                                </span>
                                                                                <span className="font-mono text-[10px] text-muted/80">
                                                                                    ·{" "}
                                                                                    {
                                                                                        item
                                                                                            .title
                                                                                            .length
                                                                                    }{" "}
                                                                                    ký tự
                                                                                </span>
                                                                            </div>
                                                                            <div className="mt-1 text-[12px] font-semibold text-main">
                                                                                {
                                                                                    item.title
                                                                                }
                                                                            </div>
                                                                        </div>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                void navigator.clipboard?.writeText(
                                                                                    item.title,
                                                                                );
                                                                                setCopiedStyleId(
                                                                                    copyKey,
                                                                                );
                                                                                setTimeout(
                                                                                    () =>
                                                                                        setCopiedStyleId(
                                                                                            null,
                                                                                        ),
                                                                                    1800,
                                                                                );
                                                                            }}
                                                                            className="inline-flex shrink-0 items-center gap-1 border border-main bg-secondary/40 px-2.5 py-1 text-[10.5px] font-semibold text-main hover:bg-secondary"
                                                                        >
                                                                            <Copy className="h-3 w-3" />
                                                                            {isCopied
                                                                                ? "Đã copy"
                                                                                : "Copy Title"}
                                                                        </button>
                                                                    </div>
                                                                );
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            ) : null}

                                            {/* 10 YouTube Descriptions */}
                                            {(selected.youtubeDescriptions
                                                ?.length ?? 0) > 0 ? (
                                                <div className="flex flex-col gap-2.5 border-t border-main pt-4">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <h3 className="text-[12px] font-semibold uppercase tracking-wide text-main">
                                                            10 Mẫu Mô Tả YouTube ({selected.youtubeDescriptions.length})
                                                        </h3>
                                                        <span className="text-[10.5px] text-muted">
                                                            Kèm Hook 2 dòng đầu, mốc thời gian Chapters thật &amp; Hashtags chuẩn
                                                        </span>
                                                    </div>
                                                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                                        {selected.youtubeDescriptions.map(
                                                            (item) => {
                                                                const copyKey = `desc-${item.id}`;
                                                                const isCopied =
                                                                    copiedStyleId ===
                                                                    copyKey;
                                                                return (
                                                                    <div
                                                                        key={
                                                                            item.id
                                                                        }
                                                                        className="flex flex-col gap-2 border border-main bg-main p-3"
                                                                    >
                                                                        <div className="flex items-center justify-between gap-2">
                                                                            <div className="flex min-w-0 items-center gap-1.5">
                                                                                <span className="border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent">
                                                                                    {
                                                                                        item.id
                                                                                    }
                                                                                </span>
                                                                                <span className="truncate text-[11px] font-semibold text-main">
                                                                                    {
                                                                                        item.angle
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => {
                                                                                    void navigator.clipboard?.writeText(
                                                                                        item.description,
                                                                                    );
                                                                                    setCopiedStyleId(
                                                                                        copyKey,
                                                                                    );
                                                                                    setTimeout(
                                                                                        () =>
                                                                                            setCopiedStyleId(
                                                                                                null,
                                                                                            ),
                                                                                        1800,
                                                                                    );
                                                                                }}
                                                                                className="inline-flex shrink-0 items-center gap-1 border border-main bg-secondary/40 px-2.5 py-1 text-[10px] font-semibold text-main hover:bg-secondary"
                                                                            >
                                                                                <Copy className="h-3 w-3" />
                                                                                {isCopied
                                                                                    ? "Đã copy"
                                                                                    : "Copy Mô tả"}
                                                                            </button>
                                                                        </div>
                                                                        <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap border border-main/60 bg-secondary/15 p-2.5 font-sans text-[11px] leading-relaxed text-main/90">
                                                                            {
                                                                                item.description
                                                                            }
                                                                        </pre>
                                                                    </div>
                                                                );
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            ) : null}
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox for inspecting a YouTube thumbnail near-fullscreen */}
            {selected && lightboxThumbnail !== null ? (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-3"
                    onClick={() => setLightboxThumbnail(null)}
                >
                    <div
                        className="flex h-[82vh] w-[84vw] max-w-[1220px] flex-col border border-main bg-main shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex shrink-0 items-center justify-between border-b border-main px-3 py-2 text-[12px] font-semibold text-main">
                            <span>
                                {selected.id.toUpperCase()} —{" "}
                                {lightboxThumbnail.styleName} (1280×720)
                            </span>
                            <div className="flex items-center gap-2">
                                <a
                                    href={`/api/animated-shorts/media/${selected.id}/thumbnail?file=${encodeURIComponent(lightboxThumbnail.fileName)}&download=1`}
                                    download={`${selected.id}_${lightboxThumbnail.fileName}`}
                                    className="inline-flex items-center gap-1 border border-accent bg-accent px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                                >
                                    <Download className="h-3.5 w-3.5" />
                                    Tải PNG đăng YouTube
                                </a>
                                <button
                                    type="button"
                                    aria-label="Đóng thumbnail"
                                    onClick={() => setLightboxThumbnail(null)}
                                    className="inline-flex h-7 w-7 items-center justify-center border border-main bg-main text-muted hover:bg-secondary hover:text-main"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black p-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/api/animated-shorts/media/${selected.id}/thumbnail?file=${encodeURIComponent(lightboxThumbnail.fileName)}&v=${mediaRevision}`}
                                alt={lightboxThumbnail.styleName}
                                className="h-full w-full select-none object-contain"
                            />
                        </div>
                        {lightboxThumbnail.styleSpec ? (
                            <div className="shrink-0 border-t border-main bg-main px-4 py-2 text-[11.5px] text-muted">
                                <strong className="text-main">
                                    {lightboxThumbnail.vibe}:
                                </strong>{" "}
                                {lightboxThumbnail.styleSpec}
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : null}

            {/* Lightbox for inspecting a 12-scene preview contact sheet near-fullscreen */}
            {selected && lightboxSheet !== null ? (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-3"
                    onClick={() => setLightboxSheet(null)}
                >
                    <div
                        className="flex h-[82vh] w-[84vw] max-w-[1220px] flex-col border border-main bg-main shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex shrink-0 items-center justify-between border-b border-main px-3 py-2 text-[12px] font-semibold text-main">
                            <span>
                                {selected.id} — Ảnh Preview {lightboxSheet}/
                                {selected.previewSheetCount}
                            </span>
                            <div className="flex items-center gap-3">
                                {selected.previewSheetCount > 1 ? (
                                    <span className="hidden text-[11px] font-normal text-muted sm:inline">
                                        ← / → chuyển ảnh · Esc đóng
                                    </span>
                                ) : null}
                                <button
                                    type="button"
                                    aria-label="Đóng ảnh preview"
                                    onClick={() => setLightboxSheet(null)}
                                    className="inline-flex h-7 w-7 items-center justify-center border border-main bg-main text-muted hover:bg-secondary hover:text-main"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black p-2">
                            {selected.previewSheetCount > 1 ? (
                                <button
                                    type="button"
                                    aria-label="Ảnh preview trước"
                                    onClick={() =>
                                        setLightboxSheet((prev) =>
                                            prev === null
                                                ? prev
                                                : stepLightboxSheet(
                                                      selected.previewSheetCount,
                                                      prev,
                                                      -1,
                                                  ),
                                        )
                                    }
                                    className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                                >
                                    <ChevronLeft className="h-6 w-6" />
                                </button>
                            ) : null}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/api/animated-shorts/media/${selected.id}/still?sheet=${lightboxSheet}&v=${mediaRevision}`}
                                alt={`Preview Sheet ${lightboxSheet}`}
                                className="h-full w-full select-none object-contain"
                            />
                            {selected.previewSheetCount > 1 ? (
                                <button
                                    type="button"
                                    aria-label="Ảnh preview kế tiếp"
                                    onClick={() =>
                                        setLightboxSheet((prev) =>
                                            prev === null
                                                ? prev
                                                : stepLightboxSheet(
                                                      selected.previewSheetCount,
                                                      prev,
                                                      1,
                                                  ),
                                        )
                                    }
                                    className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                                >
                                    <ChevronRight className="h-6 w-6" />
                                </button>
                            ) : null}
                        </div>
                    </div>
                </div>
            ) : null}

            {/* Lightbox for inspecting a shot still near-fullscreen with Left/Right navigation */}
            {selected && lightboxShot !== null ? (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-3"
                    onClick={() => setLightboxShot(null)}
                >
                    <div
                        className="flex h-[82vh] w-[84vw] max-w-[1220px] flex-col border border-main bg-main shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex shrink-0 items-center justify-between border-b border-main px-3 py-2 text-[12px] font-semibold text-main">
                            <span>
                                {selected.id} — Shot #{lightboxShot}
                                {activeLightboxShotPosition >= 0 &&
                                navigableShotIds.length > 0
                                    ? ` (${activeLightboxShotPosition + 1}/${navigableShotIds.length})`
                                    : ""}
                            </span>
                            <div className="flex items-center gap-3">
                                {navigableShotIds.length > 1 ? (
                                    <span className="hidden text-[11px] font-normal text-muted sm:inline">
                                        ← / → chuyển ảnh · Esc đóng
                                    </span>
                                ) : null}
                                <button
                                    type="button"
                                    aria-label="Đóng ảnh shot"
                                    onClick={() => setLightboxShot(null)}
                                    className="inline-flex h-7 w-7 items-center justify-center border border-main bg-main text-muted hover:bg-secondary hover:text-main"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black p-2">
                            {navigableShotIds.length > 1 ? (
                                <button
                                    type="button"
                                    aria-label="Ảnh trước"
                                    onClick={() =>
                                        setLightboxShot((prev) =>
                                            prev === null
                                                ? prev
                                                : stepLightboxShotId(
                                                      navigableShotIds,
                                                      prev,
                                                      -1,
                                                  ),
                                        )
                                    }
                                    className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                                >
                                    <ChevronLeft className="h-6 w-6" />
                                </button>
                            ) : null}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/api/animated-shorts/media/${selected.id}/still?shot=${lightboxShot}&v=${mediaRevision}`}
                                alt={`Shot ${lightboxShot}`}
                                className="h-full w-full select-none object-contain"
                            />
                            {navigableShotIds.length > 1 ? (
                                <button
                                    type="button"
                                    aria-label="Ảnh kế tiếp"
                                    onClick={() =>
                                        setLightboxShot((prev) =>
                                            prev === null
                                                ? prev
                                                : stepLightboxShotId(
                                                      navigableShotIds,
                                                      prev,
                                                      1,
                                                  ),
                                        )
                                    }
                                    className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white transition hover:bg-black/90"
                                >
                                    <ChevronRight className="h-6 w-6" />
                                </button>
                            ) : null}
                        </div>
                        {activeLightboxShotMeta?.text ? (
                            <div className="shrink-0 border-t border-main bg-main px-4 py-2 text-center text-[12px] text-main">
                                {activeLightboxShotMeta.text}
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : null}
        </section>
    );
}
