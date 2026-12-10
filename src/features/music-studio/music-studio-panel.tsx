"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Download,
    Loader2,
    Music2,
    RefreshCw,
    Sparkles,
    Trash2,
} from "lucide-react";

import type { LeftbarNavItem } from "@/components/layout/types";
import type {
    MusicPreset,
    MusicTrackItem,
} from "@/lib/music-studio/presets";
import { readRemoteVipWorkerBrowserConfig } from "@/lib/workspace/remote-vip-worker-config";

type MusicStudioPanelProps = {
    section: LeftbarNavItem;
};

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MusicStudioPanel({ section }: MusicStudioPanelProps) {
    const Icon = section.icon ?? Music2;
    const [presets, setPresets] = useState<MusicPreset[]>([]);
    const [tracks, setTracks] = useState<MusicTrackItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [progressText, setProgressText] = useState<string | null>(null);
    const [selectedPresets, setSelectedPresets] = useState<string[]>([
        "china-youth-violin-pop",
        "china-campus-romance-violin",
        "china-guofeng-violin-beat",
        "china-city-breeze-violin",
        "china-starlight-chorus-violin",
    ]);
    const [durationSec, setDurationSec] = useState<number>(180);
    const [remoteWorkerUrl, setRemoteWorkerUrl] = useState("");
    const [useRemoteEc2, setUseRemoteEc2] = useState(true);
    const [notice, setNotice] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const loadTracks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/music-studio/tracks", {
                cache: "no-store",
            });
            const data = (await res.json()) as {
                ok?: boolean;
                presets?: MusicPreset[];
                tracks?: MusicTrackItem[];
                error?: string;
            };
            if (!res.ok || !data.ok) {
                throw new Error(
                    data.error || "Không thể tải danh sách nhạc nền.",
                );
            }
            setPresets(data.presets ?? []);
            setTracks(data.tracks ?? []);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Lỗi tải Music Studio.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadTracks();
        const syncRemote = () => {
            setRemoteWorkerUrl(
                readRemoteVipWorkerBrowserConfig().endpoint.trim(),
            );
        };
        syncRemote();
        window.addEventListener("focus", syncRemote);
        window.addEventListener("storage", syncRemote);
        return () => {
            window.removeEventListener("focus", syncRemote);
            window.removeEventListener("storage", syncRemote);
        };
    }, [loadTracks]);

    const togglePreset = (id: string) => {
        setSelectedPresets((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const handleGenerate = async (presetIds: string[]) => {
        if (presetIds.length === 0) return;
        setGenerating(true);
        setError(null);
        setNotice(null);
        const generatedFiles: string[] = [];
        let lastSource: "ec2" | "local" = "local";
        try {
            const latestRemote = readRemoteVipWorkerBrowserConfig();
            const activeRemote =
                useRemoteEc2 && latestRemote.endpoint.trim()
                    ? latestRemote.endpoint.trim()
                    : "";
            const titleById = new Map(presets.map((p) => [p.id, p.title]));

            for (let i = 0; i < presetIds.length; i++) {
                const presetId = presetIds[i];
                const title = titleById.get(presetId) ?? presetId;
                setProgressText(
                    `Đang sáng tác AI (${i + 1}/${presetIds.length}): ${title}${activeRemote ? " trên EC2" : " (Local)"}...`,
                );
                const res = await fetch("/api/music-studio/tracks", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        presetIds: [presetId],
                        durationSec,
                        ...(activeRemote
                            ? {
                                  remoteEndpoint: activeRemote,
                                  ...(latestRemote.token.trim()
                                      ? { remoteToken: latestRemote.token.trim() }
                                      : {}),
                              }
                            : {}),
                    }),
                });
                const data = (await res.json()) as {
                    ok?: boolean;
                    source?: "ec2" | "local";
                    generated?: string[];
                    tracks?: MusicTrackItem[];
                    error?: string;
                };
                if (!res.ok || !data.ok) {
                    throw new Error(
                        `[${i + 1}/${presetIds.length} · ${title}] ${data.error || "Không thể tạo nhạc."}`,
                    );
                }
                if (data.source) lastSource = data.source;
                if (data.generated?.length) {
                    generatedFiles.push(...data.generated);
                }
                if (data.tracks) setTracks(data.tracks);
            }

            setNotice(
                `Đã tạo xong ${generatedFiles.length}/${presetIds.length} bản nhạc AI (${lastSource === "ec2" ? "từ EC2 tải về" : "Local"}) và lưu vào public/musics/ (sẵn sàng ghép ở Video Tools).`,
            );
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Lỗi khi tạo nhạc.",
            );
        } finally {
            setProgressText(null);
            setGenerating(false);
        }
    };

    const handleDeleteTrack = async (fileName: string) => {
        if (!window.confirm(`Xóa bản nhạc "${fileName}" khỏi public/musics/?`)) {
            return;
        }
        try {
            const res = await fetch(
                `/api/music-studio/tracks?fileName=${encodeURIComponent(fileName)}`,
                { method: "DELETE" },
            );
            const data = (await res.json()) as {
                ok?: boolean;
                tracks?: MusicTrackItem[];
            };
            if (data.ok && data.tracks) {
                setTracks(data.tracks);
            }
        } catch {
            // ignore
        }
    };

    return (
        <section className="flex h-full min-h-0 flex-col bg-secondary/20">
            {/* Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-main bg-main px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center border border-main bg-secondary/40 text-main">
                        <Icon className="h-4 w-4" />
                    </div>
                    <div>
                        <h1 className="text-[14px] font-semibold text-main">
                            {section.label}
                        </h1>
                        <p className="text-[11px] text-muted">
                            {section.description}
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {remoteWorkerUrl ? (
                        <button
                            type="button"
                            disabled={generating}
                            onClick={() => setUseRemoteEc2((v) => !v)}
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                useRemoteEc2
                                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700"
                                    : "border-main bg-main text-muted hover:bg-secondary"
                            }`}
                        >
                            <span
                                className={`h-2 w-2 rounded-full ${
                                    useRemoteEc2 ? "bg-emerald-500" : "bg-muted"
                                }`}
                            />
                            {useRemoteEc2
                                ? `Tạo nhạc trên EC2 (${remoteWorkerUrl.replace(/^https?:\/\//u, "")})`
                                : "Local Mac"}
                        </button>
                    ) : null}
                    <select
                        value={durationSec}
                        onChange={(e) => setDurationSec(Number(e.target.value))}
                        disabled={generating}
                        aria-label="Thời lượng mỗi bài nhạc"
                        className="border border-main bg-main px-2.5 py-1.5 text-[11px] font-medium text-main"
                    >
                        <option value={90}>90 giây (1m30s)</option>
                        <option value={120}>120 giây (2 phút)</option>
                        <option value={180}>180 giây (3 phút · Chuẩn tập phim)</option>
                        <option value={210}>210 giây (3m30s)</option>
                    </select>
                    <button
                        type="button"
                        disabled={generating || selectedPresets.length === 0}
                        onClick={() => void handleGenerate(selectedPresets)}
                        className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                    >
                        {generating ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                            <Sparkles className="h-3.5 w-3.5" />
                        )}
                        {generating
                            ? progressText || "Đang sáng tác nhạc AI..."
                            : `Tạo ${selectedPresets.length} bài đã chọn`}
                    </button>
                    <button
                        type="button"
                        disabled={generating || presets.length === 0}
                        onClick={() =>
                            void handleGenerate(presets.map((p) => p.id))
                        }
                        className="inline-flex items-center gap-1.5 border border-main bg-main px-3 py-1.5 text-[11px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                    >
                        Tạo trọn bộ {presets.length} bài
                    </button>
                    <button
                        type="button"
                        onClick={() => void loadTracks()}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 border border-main bg-main px-2.5 py-1.5 text-[11px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                    >
                        <RefreshCw
                            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                        />
                        Refresh
                    </button>
                </div>
            </div>

            {progressText ? (
                <div className="border-b border-accent/40 bg-accent/10 px-5 py-2 text-[11px] font-semibold text-accent">
                    {progressText}
                </div>
            ) : null}
            {error ? (
                <div className="border-b border-red-500/40 bg-red-500/10 px-5 py-2 text-[11px] font-semibold text-red-700">
                    {error}
                </div>
            ) : null}
            {notice ? (
                <div className="border-b border-emerald-500/40 bg-emerald-500/10 px-5 py-2 text-[11px] font-semibold text-emerald-700">
                    {notice}
                </div>
            ) : null}

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-5 xl:grid-cols-[1.25fr_1fr]">
                {/* Left: 5 Curated Violin-Led Chinese Youth Pop Presets (1.mp3 style) */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[12px] font-semibold uppercase tracking-wide text-muted">
                            Bộ 5 phong cách Nhạc Trẻ China · Violin chủ đạo (chuẩn vibe 1.mp3 · MusicGen Stereo)
                        </h2>
                        <div className="flex items-center gap-2 text-[11px]">
                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedPresets(presets.map((p) => p.id))
                                }
                                className="text-accent hover:underline"
                            >
                                Chọn tất cả
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedPresets([])}
                                className="text-muted hover:text-main"
                            >
                                Bỏ chọn
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                        {presets.map((preset) => {
                            const active = selectedPresets.includes(preset.id);
                            return (
                                <div
                                    key={preset.id}
                                    onClick={() => togglePreset(preset.id)}
                                    className={`cursor-pointer border p-3 transition-colors ${
                                        active
                                            ? "border-accent bg-accent/10"
                                            : "border-main bg-main hover:bg-secondary/35"
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <div className="text-[12px] font-semibold text-main">
                                                {active ? "✓ " : ""}
                                                {preset.title}
                                            </div>
                                            <div className="mt-0.5 text-[10px] font-medium text-accent">
                                                {preset.mood} · {preset.bpm} BPM
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            disabled={generating}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                void handleGenerate([preset.id]);
                                            }}
                                            className="shrink-0 border border-main bg-main px-2 py-0.5 text-[10px] font-semibold text-main hover:bg-secondary disabled:opacity-50"
                                        >
                                            Tạo lẻ
                                        </button>
                                    </div>
                                    <div className="mt-1.5 text-[11px] text-main/80">
                                        {preset.instruments}
                                    </div>
                                    <div className="mt-1 text-[10px] text-muted">
                                        Hợp với: {preset.recommendedFor}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right: Library of Generated & Existing Tracks in public/musics/ */}
                <div className="flex flex-col gap-3">
                    <h2 className="text-[12px] font-semibold uppercase tracking-wide text-muted">
                        Kho nhạc sẵn có trong public/musics/ ({tracks.length} bài)
                    </h2>
                    {tracks.length === 0 ? (
                        <div className="border border-dashed border-main bg-main p-6 text-center text-[12px] text-muted">
                            Chưa có bản nhạc nào trong <code>public/musics/</code>. Chọn phong cách bên trái rồi bấm <strong>Tạo bài</strong>!
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {tracks.map((track) => (
                                <div
                                    key={track.fileName}
                                    className="flex flex-col gap-2 border border-main bg-main p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <div className="truncate font-mono text-[11px] font-semibold text-main">
                                                {track.fileName}
                                            </div>
                                            <div className="text-[10px] text-muted">
                                                {formatBytes(track.sizeBytes)}
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1.5">
                                            <a
                                                href={`${track.url}?download=1`}
                                                download={track.fileName}
                                                className="inline-flex h-7 w-7 items-center justify-center border border-main bg-main text-muted hover:bg-secondary hover:text-main"
                                                title="Tải về"
                                            >
                                                <Download className="h-3.5 w-3.5" />
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    void handleDeleteTrack(
                                                        track.fileName,
                                                    )
                                                }
                                                className="inline-flex h-7 w-7 items-center justify-center border border-main bg-main text-muted hover:border-red-500/50 hover:text-red-600"
                                                title="Xóa bản nhạc"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                    <audio
                                        controls
                                        preload="none"
                                        src={track.url}
                                        className="h-8 w-full"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
