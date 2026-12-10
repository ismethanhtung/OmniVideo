"use client";

import { useEffect, useRef, useState } from "react";
import {
    Briefcase,
    Merge,
    Music,
    Pause,
    Play,
    RefreshCw,
    Scissors,
    Download,
    GripVertical,
    Trash2,
    Upload,
    Volume2,
    VolumeX,
    X,
} from "lucide-react";

import type { LeftbarNavItem } from "@/components/layout/types";
import { StatusText } from "@/components/ui/status-text";
import {
    finishProgressTask,
    startProgressTask,
    updateProgressTask,
} from "@/lib/ui/progress-center";

type VideoSplitterPanelProps = {
    section: LeftbarNavItem;
};

type SubmitState =
    | { status: "idle"; message: string }
    | { status: "running"; message: string }
    | {
          status: "success";
          message: string;
          downloadUrl: string;
          archiveName: string;
          outputCount: number;
      }
    | { status: "failed"; message: string; errorCode?: string };

type SplitMode = "interval" | "parts" | "head" | "short";

type MergeVideoMetadata =
    | {
          status: "ready";
          width: number;
          height: number;
          durationSeconds: number;
      }
    | { status: "error" };

type SavedMusicTrack = {
    source: string;
    label: string;
    fileName?: string;
    sizeBytes?: number;
};

const MUSIC_VOLUME_PRESETS = [0.1, 0.18, 0.25, 0.4, 0.7, 1.0] as const;

function formatBytesShort(bytes?: number) {
    if (!bytes || bytes <= 0) return "";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

const SPLIT_MODE_OPTIONS: Array<{ value: SplitMode; label: string }> = [
    { value: "interval", label: "Block" },
    { value: "parts", label: "Parts" },
    { value: "head", label: "Head clip" },
    { value: "short", label: "YouTube Short 9:16" },
];

function formatAspectRatio(width: number, height: number) {
    if (!width || !height) return "Unknown ratio";
    const divisor = (left: number, right: number): number =>
        right === 0 ? left : divisor(right, left % right);
    const factor = divisor(width, height);
    return `${width / factor}:${height / factor}`;
}

export function VideoSplitterPanel({ section }: VideoSplitterPanelProps) {
    const Icon = section.icon ?? Briefcase;
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [mergeFiles, setMergeFiles] = useState<File[]>([]);
    const [mergePreviewUrls, setMergePreviewUrls] = useState<string[]>([]);
    const [mergeVideoMetadata, setMergeVideoMetadata] = useState<
        Record<string, MergeVideoMetadata>
    >({});
    const [activePreviewIndex, setActivePreviewIndex] = useState(0);
    const [draggedMergeIndex, setDraggedMergeIndex] = useState<number | null>(
        null,
    );
    const [mode, setMode] = useState<SplitMode>("interval");
    const [intervalMinutes, setIntervalMinutes] = useState(30);
    const [headMinutes, setHeadMinutes] = useState(15);
    const [shortStartSeconds, setShortStartSeconds] = useState(0);
    const [shortDurationSeconds, setShortDurationSeconds] = useState(60);
    const [splitParts, setSplitParts] = useState(2);
    const [state, setState] = useState<SubmitState>({
        status: "idle",
        message:
            "Use Split for chunking and Merge for combining parts. Merge uses stream-copy to keep CPU/RAM low.",
    });

    // --- Video + Persistent Music Mixer state ---
    const [mixVideoFile, setMixVideoFile] = useState<File | null>(null);
    const [mixVideoUrl, setMixVideoUrl] = useState<string>("");
    const [mixVideoDuration, setMixVideoDuration] = useState<number>(0);
    const [isDraggingMixVideo, setIsDraggingMixVideo] = useState(false);
    const [isDraggingMixMusic, setIsDraggingMixMusic] = useState(false);

    const [savedMusicList, setSavedMusicList] = useState<SavedMusicTrack[]>([]);
    const [selectedMusicSource, setSelectedMusicSource] = useState<string>("");
    const [pendingMusicFile, setPendingMusicFile] = useState<File | null>(null);
    const [pendingMusicUrl, setPendingMusicUrl] = useState<string>("");
    const [isUploadingMusic, setIsUploadingMusic] = useState(false);
    const [musicStatusNote, setMusicStatusNote] = useState<string>("");
    const [previewingTrackSource, setPreviewingTrackSource] = useState<
        string | null
    >(null);

    const [mixVideoVolume, setMixVideoVolume] = useState<number>(1.0);
    const [muteOriginalAudio, setMuteOriginalAudio] = useState<boolean>(false);
    const [mixMusicVolume, setMixMusicVolume] = useState<number>(0.18);
    const [loopMusic, setLoopMusic] = useState<boolean>(true);
    const [musicTrimStartSeconds, setMusicTrimStartSeconds] =
        useState<number>(0);
    const [musicDelaySeconds, setMusicDelaySeconds] = useState<number>(0);
    const [fadeInSeconds, setFadeInSeconds] = useState<number>(1.5);
    const [fadeOutSeconds, setFadeOutSeconds] = useState<number>(2.5);

    const mixVideoRef = useRef<HTMLVideoElement | null>(null);
    const mixSyncAudioRef = useRef<HTMLAudioElement | null>(null);
    const trackSampleAudioRef = useRef<HTMLAudioElement | null>(null);

    const loadSavedMusicList = async (preferredSource?: string) => {
        try {
            const response = await fetch(
                "/api/video-processing/background-music",
            );
            const payload = (await response.json()) as {
                ok: boolean;
                data?: SavedMusicTrack[];
            };
            if (response.ok && payload.ok && Array.isArray(payload.data)) {
                setSavedMusicList(payload.data);
                setSelectedMusicSource((prev) => {
                    if (preferredSource) return preferredSource;
                    if (
                        prev &&
                        payload.data?.some((item) => item.source === prev)
                    ) {
                        return prev;
                    }
                    return payload.data?.[0]?.source ?? "";
                });
            }
        } catch {
            // Keep existing list on transient error
        }
    };

    useEffect(() => {
        void loadSavedMusicList();
    }, []);

    useEffect(() => {
        if (!mixVideoFile) {
            setMixVideoUrl("");
            setMixVideoDuration(0);
            return;
        }
        const objectUrl = URL.createObjectURL(mixVideoFile);
        setMixVideoUrl(objectUrl);
        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [mixVideoFile]);

    useEffect(() => {
        if (!pendingMusicFile) {
            setPendingMusicUrl("");
            return;
        }
        const objectUrl = URL.createObjectURL(pendingMusicFile);
        setPendingMusicUrl(objectUrl);
        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [pendingMusicFile]);

    const activePreviewMusicUrl = pendingMusicUrl || selectedMusicSource;

    // Keep live preview volumes in sync immediately as sliders move
    useEffect(() => {
        if (mixVideoRef.current) {
            mixVideoRef.current.muted = muteOriginalAudio;
            mixVideoRef.current.volume = Math.min(
                1,
                Math.max(0, mixVideoVolume),
            );
        }
        if (mixSyncAudioRef.current) {
            mixSyncAudioRef.current.volume = Math.min(
                1,
                Math.max(0, mixMusicVolume),
            );
            mixSyncAudioRef.current.loop = loopMusic;
        }
    }, [mixVideoVolume, muteOriginalAudio, mixMusicVolume, loopMusic]);

    const syncPreviewAudioToVideo = (forcePlay = false) => {
        const videoEl = mixVideoRef.current;
        const audioEl = mixSyncAudioRef.current;
        if (!videoEl || !audioEl || !activePreviewMusicUrl) return;

        const vTime = videoEl.currentTime || 0;
        if (vTime < musicDelaySeconds) {
            audioEl.pause();
            return;
        }
        const relTime = vTime - musicDelaySeconds + musicTrimStartSeconds;
        const audioDur =
            Number.isFinite(audioEl.duration) && audioEl.duration > 0
                ? audioEl.duration
                : 0;
        if (audioDur > 0) {
            if (!loopMusic && relTime >= audioDur) {
                audioEl.pause();
                return;
            }
            const targetTime = loopMusic ? relTime % audioDur : relTime;
            if (Math.abs(audioEl.currentTime - targetTime) > 0.35) {
                audioEl.currentTime = targetTime;
            }
        }
        if ((forcePlay || !videoEl.paused) && audioEl.paused) {
            void audioEl.play().catch(() => undefined);
        }
    };

    const handleUploadMusicFilesToLibrary = async (
        files: FileList | File[] | null,
    ) => {
        const list = files ? Array.from(files) : [];
        if (list.length === 0) return;

        setPendingMusicFile(list[0] ?? null);
        setIsUploadingMusic(true);
        setMusicStatusNote("Đang lưu nhạc vào kho public/musics/...");

        try {
            const formData = new FormData();
            for (const f of list) {
                formData.append("musicFiles", f);
            }
            const response = await fetch(
                "/api/video-processing/background-music",
                {
                    method: "POST",
                    body: formData,
                },
            );
            const payload = (await response.json()) as {
                ok: boolean;
                data?: {
                    uploaded?: SavedMusicTrack[];
                    items?: SavedMusicTrack[];
                };
                error?: string;
            };
            if (!response.ok || !payload.ok || !payload.data) {
                throw new Error(
                    payload.error || "Không thể lưu nhạc vào thư viện.",
                );
            }

            const items = payload.data.items ?? [];
            const newest = payload.data.uploaded?.[0];
            setSavedMusicList(items);
            if (newest?.source) {
                setSelectedMusicSource(newest.source);
                setPendingMusicFile(null);
            }
            setMusicStatusNote(
                newest
                    ? `Đã lưu "${newest.fileName ?? newest.label}" vào public/musics/ (lần sau có thể chọn ngay trong danh sách).`
                    : "Đã cập nhật danh sách nhạc.",
            );
        } catch (error) {
            // Keep pendingMusicFile so the user can still mix even if saving to disk was blocked
            setMusicStatusNote(
                error instanceof Error
                    ? error.message
                    : "Lưu nhạc vào thư viện thất bại (vẫn có thể ghép trực tiếp).",
            );
        } finally {
            setIsUploadingMusic(false);
        }
    };

    const handleDeleteSavedMusic = async (source: string) => {
        try {
            if (previewingTrackSource === source) {
                trackSampleAudioRef.current?.pause();
                setPreviewingTrackSource(null);
            }
            const response = await fetch(
                "/api/video-processing/background-music",
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ source }),
                },
            );
            const payload = (await response.json()) as {
                ok: boolean;
                data?: { items?: SavedMusicTrack[] };
                error?: string;
            };
            if (!response.ok || !payload.ok) {
                throw new Error(payload.error || "Xóa nhạc thất bại.");
            }
            const items = payload.data?.items ?? [];
            setSavedMusicList(items);
            if (selectedMusicSource === source) {
                setSelectedMusicSource(items[0]?.source ?? "");
            }
            setMusicStatusNote(`Đã xóa ${source} khỏi danh sách.`);
        } catch (error) {
            setMusicStatusNote(
                error instanceof Error ? error.message : "Xóa nhạc thất bại.",
            );
        }
    };

    const toggleSampleTrackPreview = (source: string) => {
        const audio = trackSampleAudioRef.current;
        if (!audio) return;
        if (previewingTrackSource === source && !audio.paused) {
            audio.pause();
            setPreviewingTrackSource(null);
            return;
        }
        mixVideoRef.current?.pause();
        mixSyncAudioRef.current?.pause();
        audio.src = source;
        audio.volume = Math.min(1, Math.max(0.1, mixMusicVolume));
        audio.currentTime = Math.max(0, musicTrimStartSeconds);
        setPreviewingTrackSource(source);
        void audio.play().catch(() => setPreviewingTrackSource(null));
    };

    const runMixMusic = async () => {
        if (!mixVideoFile) {
            setState({
                status: "failed",
                message: "Vui lòng kéo thả hoặc chọn video cần ghép nhạc.",
                errorCode: "VAL_VIDEO_FILE_REQUIRED",
            });
            return;
        }
        if (!pendingMusicFile && !selectedMusicSource) {
            setState({
                status: "failed",
                message:
                    "Vui lòng kéo thả file nhạc hoặc chọn 1 bài nhạc trong danh sách đã lưu.",
                errorCode: "VAL_MUSIC_REQUIRED",
            });
            return;
        }

        mixVideoRef.current?.pause();
        mixSyncAudioRef.current?.pause();
        trackSampleAudioRef.current?.pause();
        setPreviewingTrackSource(null);

        setState({
            status: "running",
            message:
                "Đang ghép nhạc vào video bằng FFmpeg stream-copy (giữ nguyên 100% chất lượng hình ảnh)...",
        });
        const taskId = startProgressTask({
            title: "Ghép nhạc vào video",
            description: "Uploading video & mixing audio tracks...",
            scope: "system",
            progress: 25,
        });

        try {
            const formData = new FormData();
            formData.set("videoFile", mixVideoFile);
            if (pendingMusicFile) {
                formData.set("musicFile", pendingMusicFile);
                formData.set("saveMusicToLibrary", "true");
            } else {
                formData.set("musicSource", selectedMusicSource);
            }
            formData.set("videoVolume", String(mixVideoVolume));
            formData.set("musicVolume", String(mixMusicVolume));
            formData.set("muteOriginalAudio", String(muteOriginalAudio));
            formData.set("loopMusic", String(loopMusic));
            formData.set(
                "musicTrimStartSeconds",
                String(musicTrimStartSeconds),
            );
            formData.set("musicDelaySeconds", String(musicDelaySeconds));
            formData.set("fadeInSeconds", String(fadeInSeconds));
            formData.set("fadeOutSeconds", String(fadeOutSeconds));

            updateProgressTask(taskId, {
                description: "Mixing voice + background music (48kHz AAC)...",
                progress: 70,
            });

            const response = await fetch("/api/video-processing/mix-music", {
                method: "POST",
                body: formData,
            });
            const payload = (await response.json()) as {
                ok: boolean;
                data?: {
                    fileName: string;
                    downloadUrl: string;
                    savedMusic?: SavedMusicTrack | null;
                };
                error?: string;
                errorCode?: string;
            };

            if (!response.ok || !payload.ok || !payload.data) {
                throw new Error(payload.error || "Ghép nhạc vào video thất bại.");
            }

            if (payload.data.savedMusic?.source) {
                await loadSavedMusicList(payload.data.savedMusic.source);
                setPendingMusicFile(null);
            }

            const link = document.createElement("a");
            link.href = payload.data.downloadUrl;
            link.setAttribute("download", payload.data.fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();

            setState({
                status: "success",
                message:
                    "Ghép nhạc hoàn tất! Đã tải video MP4 (giữ nguyên độ nét gốc + âm thanh 48kHz).",
                downloadUrl: payload.data.downloadUrl,
                archiveName: payload.data.fileName,
                outputCount: 1,
            });
            finishProgressTask({
                id: taskId,
                status: "success",
                description: "Video with music ready.",
            });
        } catch (error) {
            setState({
                status: "failed",
                message:
                    error instanceof Error
                        ? error.message
                        : "Ghép nhạc vào video thất bại.",
            });
            finishProgressTask({
                id: taskId,
                status: "failed",
                description: "Video music mix failed.",
                error: error instanceof Error ? error.message : "Unknown error",
            });
        }
    };

    const appendMergeFile = (file: File | null) => {
        if (!file) return;
        setMergeFiles((previous) => [...previous, file]);
    };

    const moveMergeFile = (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex) return;
        setMergeFiles((previous) => {
            const next = [...previous];
            const [file] = next.splice(fromIndex, 1);
            if (!file) return previous;
            next.splice(toIndex, 0, file);
            return next;
        });
    };

    const removeMergeFile = (index: number) => {
        setMergeFiles((previous) =>
            previous.filter((_, fileIndex) => fileIndex !== index),
        );
    };

    useEffect(() => {
        const urls = mergeFiles.map((file) => URL.createObjectURL(file));
        let isCurrent = true;
        setMergePreviewUrls(urls);
        setMergeVideoMetadata({});
        setActivePreviewIndex(0);
        urls.forEach((url) => {
            const video = document.createElement("video");
            video.preload = "metadata";
            video.onloadedmetadata = () => {
                if (!isCurrent || !video.videoWidth || !video.videoHeight)
                    return;
                setMergeVideoMetadata((previous) => ({
                    ...previous,
                    [url]: {
                        status: "ready",
                        width: video.videoWidth,
                        height: video.videoHeight,
                        durationSeconds: video.duration,
                    },
                }));
            };
            video.onerror = () => {
                if (!isCurrent) return;
                setMergeVideoMetadata((previous) => ({
                    ...previous,
                    [url]: { status: "error" },
                }));
            };
            video.src = url;
        });
        return () => {
            isCurrent = false;
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [mergeFiles]);

    const referenceMergeFormat = mergePreviewUrls
        .map((url) => mergeVideoMetadata[url])
        .find(
            (metadata): metadata is Extract<MergeVideoMetadata, { status: "ready" }> =>
                metadata?.status === "ready",
        );

    const runSplit = async () => {
        if (!videoFile) {
            setState({
                status: "failed",
                message: "Vui lòng chọn video local trước khi chạy split.",
                errorCode: "VAL_VIDEO_REQUIRED",
            });
            return;
        }

        setState({
            status: "running",
            message:
                mode === "short"
                    ? "Đang chuẩn bị YouTube Short..."
                    : "Đang chuẩn bị split...",
        });
        const taskId = startProgressTask({
            title: mode === "short" ? "YouTube Short" : "Video split",
            description: "Uploading source video...",
            scope: "system",
            progress: 20,
        });

        try {
            const formData = new FormData();
            formData.set("videoFile", videoFile);
            if (mode === "short") {
                if (
                    !Number.isFinite(shortStartSeconds) ||
                    !Number.isFinite(shortDurationSeconds) ||
                    shortStartSeconds < 0 ||
                    shortDurationSeconds <= 0
                ) {
                    throw new Error(
                        "YouTube Short cần start >= 0 và duration > 0 giây.",
                    );
                }
                formData.set("responseMode", "binary");
                formData.set("shortClipEnabled", "true");
                formData.set("shortClipStart", String(shortStartSeconds));
                formData.set(
                    "shortClipDuration",
                    String(shortDurationSeconds),
                );

                updateProgressTask(taskId, {
                    description: "Rendering 9:16 short with ffmpeg...",
                    progress: 70,
                });
                const response = await fetch("/api/video-processing/edit", {
                    method: "POST",
                    body: formData,
                });
                if (!response.ok) {
                    const text = await response.text();
                    throw new Error(text || "YouTube Short render failed.");
                }
                const blob = await response.blob();
                const fileName = decodeURIComponent(
                    response.headers.get("X-OmniVideo-File-Name") ||
                        "youtube-short.mp4",
                );
                const downloadUrl = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = downloadUrl;
                link.setAttribute("download", fileName);
                document.body.appendChild(link);
                link.click();
                link.remove();

                setState({
                    status: "success",
                    message:
                        "YouTube Short hoàn tất. Đã gửi request tải MP4 về browser.",
                    downloadUrl,
                    archiveName: fileName,
                    outputCount: 1,
                });
                finishProgressTask({
                    id: taskId,
                    status: "success",
                    description: "YouTube Short MP4 ready.",
                });
                return;
            }

            formData.set("mode", mode);
            if (mode === "interval")
                formData.set("intervalMinutes", String(intervalMinutes));
            else if (mode === "parts")
                formData.set("splitParts", String(splitParts));
            else formData.set("headMinutes", String(headMinutes));

            updateProgressTask(taskId, {
                description: "Splitting video with ffmpeg...",
                progress: 70,
            });
            const response = await fetch("/api/video-processing/split", {
                method: "POST",
                body: formData,
            });
            const payload = (await response.json()) as {
                ok: boolean;
                data?: {
                    outputCount: number;
                    archiveName: string;
                    downloadUrl: string;
                };
                error?: string;
            };

            if (!response.ok || !payload.ok || !payload.data) {
                throw new Error(payload.error || "Video split failed.");
            }

            const link = document.createElement("a");
            link.href = payload.data.downloadUrl;
            link.setAttribute("download", "");
            document.body.appendChild(link);
            link.click();
            link.remove();

            setState({
                status: "success",
                message:
                    "Split hoàn tất. Đã gửi request tải ZIP về browser. Nếu chưa thấy download, bấm link trực tiếp.",
                downloadUrl: payload.data.downloadUrl,
                archiveName: payload.data.archiveName,
                outputCount: payload.data.outputCount,
            });
            finishProgressTask({
                id: taskId,
                status: "success",
                description: "Video split package ready.",
            });
        } catch (error) {
            setState({
                status: "failed",
                message:
                    error instanceof Error
                        ? error.message
                        : "Video split failed.",
            });
            finishProgressTask({
                id: taskId,
                status: "failed",
                description: "Video split failed.",
                error: error instanceof Error ? error.message : "Unknown error",
            });
        }
    };

    const runMerge = async () => {
        if (mergeFiles.length < 2) {
            setState({
                status: "failed",
                message: "Vui lòng chọn ít nhất 2 video để merge.",
                errorCode: "VAL_VIDEO_FILES_MIN_REQUIRED",
            });
            return;
        }

        setState({ status: "running", message: "Đang chuẩn bị merge..." });
        const taskId = startProgressTask({
            title: "Video merge",
            description: "Uploading video parts...",
            scope: "system",
            progress: 20,
        });

        try {
            const formData = new FormData();
            for (const file of mergeFiles) formData.append("videoFiles", file);

            updateProgressTask(taskId, {
                description: "Merging videos with ffmpeg concat copy...",
                progress: 70,
            });
            const response = await fetch("/api/video-processing/merge", {
                method: "POST",
                body: formData,
            });
            const payload = (await response.json()) as {
                ok: boolean;
                data?: {
                    inputCount: number;
                    fileName: string;
                    downloadUrl: string;
                };
                error?: string;
            };

            if (!response.ok || !payload.ok || !payload.data) {
                throw new Error(payload.error || "Video merge failed.");
            }

            const link = document.createElement("a");
            link.href = payload.data.downloadUrl;
            link.setAttribute("download", "");
            document.body.appendChild(link);
            link.click();
            link.remove();

            setState({
                status: "success",
                message:
                    "Merge hoàn tất. Đã gửi request tải file MP4 merged về browser.",
                downloadUrl: payload.data.downloadUrl,
                archiveName: payload.data.fileName,
                outputCount: payload.data.inputCount,
            });
            finishProgressTask({
                id: taskId,
                status: "success",
                description: "Merged video ready.",
            });
        } catch (error) {
            setState({
                status: "failed",
                message:
                    error instanceof Error
                        ? error.message
                        : "Video merge failed.",
            });
            finishProgressTask({
                id: taskId,
                status: "failed",
                description: "Video merge failed.",
                error: error instanceof Error ? error.message : "Unknown error",
            });
        }
    };

    return (
        <section className="space-y-4 border border-main bg-main p-4 md:p-5">
            <article className="space-y-4 border border-main bg-secondary/20 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-main pb-3">
                    <div className="flex items-center gap-2">
                        <Music className="h-4 w-4 text-accent" />
                        <div>
                            <p className="text-[13px] font-semibold text-main">
                                Ghép Nhạc Vào Video (Kéo Thả Video & Kho Nhạc Đã Lưu)
                            </p>
                            <p className="text-[11px] text-muted">
                                Kéo thả video + kéo thả nhạc (tự động lưu vào{" "}
                                <code className="text-main">public/musics/</code>{" "}
                                để lần sau chọn ngay không cần upload lại). Giữ nguyên 100% độ nét gốc của video (FFmpeg stream-copy).
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => void loadSavedMusicList()}
                        className="inline-flex items-center gap-1.5 border border-main bg-main px-2.5 py-1 text-[10px] font-semibold text-main hover:bg-secondary"
                    >
                        <RefreshCw className="h-3 w-3" /> Làm mới kho nhạc
                    </button>
                </div>

                <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                    <div className="space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <label
                                onDragOver={(event) => {
                                    event.preventDefault();
                                    setIsDraggingMixVideo(true);
                                }}
                                onDragLeave={() => setIsDraggingMixVideo(false)}
                                onDrop={(event) => {
                                    event.preventDefault();
                                    setIsDraggingMixVideo(false);
                                    const dropped =
                                        event.dataTransfer.files?.[0] ?? null;
                                    if (dropped) setMixVideoFile(dropped);
                                }}
                                className={`flex cursor-pointer flex-col justify-between border-2 border-dashed p-3 transition-colors ${
                                    isDraggingMixVideo
                                        ? "border-accent bg-accent/10"
                                        : mixVideoFile
                                          ? "border-emerald-500/60 bg-emerald-500/5"
                                          : "border-main bg-main hover:bg-secondary/40"
                                }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <span className="text-[11px] font-semibold text-main">
                                        1. Kéo thả Video vào đây
                                    </span>
                                    <Upload className="h-3.5 w-3.5 shrink-0 text-muted" />
                                </div>
                                <p className="mt-1.5 truncate text-[11px] text-muted">
                                    {mixVideoFile
                                        ? `${mixVideoFile.name} (${formatBytesShort(mixVideoFile.size)}${mixVideoDuration > 0 ? ` · ${Math.round(mixVideoDuration)}s` : ""})`
                                        : "Hoặc bấm để chọn file .mp4, .mov, .webm..."}
                                </p>
                                <input
                                    type="file"
                                    accept="video/*"
                                    onChange={(event) => {
                                        setMixVideoFile(
                                            event.currentTarget.files?.[0] ??
                                                null,
                                        );
                                    }}
                                    className="sr-only"
                                />
                            </label>

                            <label
                                onDragOver={(event) => {
                                    event.preventDefault();
                                    setIsDraggingMixMusic(true);
                                }}
                                onDragLeave={() => setIsDraggingMixMusic(false)}
                                onDrop={(event) => {
                                    event.preventDefault();
                                    setIsDraggingMixMusic(false);
                                    void handleUploadMusicFilesToLibrary(
                                        event.dataTransfer.files,
                                    );
                                }}
                                className={`flex cursor-pointer flex-col justify-between border-2 border-dashed p-3 transition-colors ${
                                    isDraggingMixMusic
                                        ? "border-accent bg-accent/10"
                                        : pendingMusicFile || selectedMusicSource
                                          ? "border-sky-500/60 bg-sky-500/5"
                                          : "border-main bg-main hover:bg-secondary/40"
                                }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <span className="text-[11px] font-semibold text-main">
                                        2. Kéo thả Nhạc mới (Tự lưu vào Kho)
                                    </span>
                                    <Music className="h-3.5 w-3.5 shrink-0 text-muted" />
                                </div>
                                <p className="mt-1.5 truncate text-[11px] text-muted">
                                    {isUploadingMusic
                                        ? "Đang lưu vào public/musics/..."
                                        : pendingMusicFile
                                          ? `Đang dùng: ${pendingMusicFile.name}`
                                          : "Kéo thả .mp3, .wav, .m4a, .flac... để lưu & chọn"}
                                </p>
                                <input
                                    type="file"
                                    accept=".mp3,.wav,.m4a,.aac,.ogg,.flac,audio/*"
                                    multiple
                                    onChange={(event) => {
                                        void handleUploadMusicFilesToLibrary(
                                            event.currentTarget.files,
                                        );
                                        event.currentTarget.value = "";
                                    }}
                                    className="sr-only"
                                />
                            </label>
                        </div>

                        {musicStatusNote ? (
                            <p className="border border-main bg-main px-2.5 py-1.5 text-[10px] text-muted">
                                {musicStatusNote}
                            </p>
                        ) : null}

                        <div className="space-y-1.5 border border-main bg-main p-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-semibold text-main">
                                    Kho Nhạc Đã Lưu ({savedMusicList.length} bài trong public/musics/)
                                </span>
                                <span className="text-[10px] text-muted">
                                    Bấm tên bài để chọn · ▶ để nghe thử
                                </span>
                            </div>

                            {savedMusicList.length === 0 ? (
                                <p className="py-2 text-[11px] text-muted">
                                    Chưa có bài nhạc nào. Hãy kéo thả nhạc vào ô phía trên!
                                </p>
                            ) : (
                                <div className="max-h-44 space-y-1 overflow-y-auto pr-1">
                                    {savedMusicList.map((item) => {
                                        const isSelected =
                                            !pendingMusicFile &&
                                            selectedMusicSource === item.source;
                                        const isPlayingSample =
                                            previewingTrackSource ===
                                            item.source;
                                        return (
                                            <div
                                                key={item.source}
                                                onClick={() => {
                                                    setPendingMusicFile(null);
                                                    setSelectedMusicSource(
                                                        item.source,
                                                    );
                                                }}
                                                className={`flex cursor-pointer items-center gap-2 border px-2.5 py-1.5 text-[11px] ${
                                                    isSelected
                                                        ? "border-accent bg-accent/10 font-semibold text-accent"
                                                        : "border-transparent bg-secondary/25 text-main hover:bg-secondary/45"
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="savedMusicTrack"
                                                    checked={isSelected}
                                                    onChange={() => {
                                                        setPendingMusicFile(
                                                            null,
                                                        );
                                                        setSelectedMusicSource(
                                                            item.source,
                                                        );
                                                    }}
                                                    className="shrink-0"
                                                />
                                                <span className="min-w-0 flex-1 truncate">
                                                    {item.fileName ||
                                                        item.label}
                                                </span>
                                                {item.sizeBytes ? (
                                                    <span className="shrink-0 text-[9px] text-muted">
                                                        {formatBytesShort(
                                                            item.sizeBytes,
                                                        )}
                                                    </span>
                                                ) : null}
                                                <button
                                                    type="button"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        toggleSampleTrackPreview(
                                                            item.source,
                                                        );
                                                    }}
                                                    className="inline-flex shrink-0 items-center gap-1 border border-main bg-main px-1.5 py-0.5 text-[10px] text-main hover:bg-secondary"
                                                    title="Nghe thử nhạc"
                                                >
                                                    {isPlayingSample ? (
                                                        <Pause className="h-3 w-3" />
                                                    ) : (
                                                        <Play className="h-3 w-3" />
                                                    )}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        void handleDeleteSavedMusic(
                                                            item.source,
                                                        );
                                                    }}
                                                    className="shrink-0 p-0.5 text-muted hover:text-rose-600"
                                                    title={`Xóa ${item.fileName || item.label}`}
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                            <audio
                                ref={trackSampleAudioRef}
                                onEnded={() => setPreviewingTrackSource(null)}
                                className="hidden"
                            />
                        </div>

                        <div className="space-y-3 border border-main bg-main p-3">
                            <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px]">
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-main">
                                        {muteOriginalAudio ? (
                                            <VolumeX className="h-3.5 w-3.5 text-rose-500" />
                                        ) : (
                                            <Volume2 className="h-3.5 w-3.5 text-main" />
                                        )}
                                        Âm lượng Giọng đọc / Video gốc:{" "}
                                        {muteOriginalAudio
                                            ? "Tắt (0%)"
                                            : `${Math.round(mixVideoVolume * 100)}%`}
                                    </span>
                                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-muted">
                                        <input
                                            type="checkbox"
                                            checked={muteOriginalAudio}
                                            onChange={(event) =>
                                                setMuteOriginalAudio(
                                                    event.currentTarget.checked,
                                                )
                                            }
                                        />
                                        Tắt tiếng gốc
                                    </label>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={2}
                                    step={0.05}
                                    disabled={muteOriginalAudio}
                                    value={mixVideoVolume}
                                    onChange={(event) =>
                                        setMixVideoVolume(
                                            Number(event.currentTarget.value),
                                        )
                                    }
                                    className="w-full accent-sky-600 disabled:opacity-40"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                    <span className="font-semibold text-main">
                                        Âm lượng Nhạc nền:{" "}
                                        {Math.round(mixMusicVolume * 100)}%
                                    </span>
                                    <div className="flex flex-wrap gap-1">
                                        {MUSIC_VOLUME_PRESETS.map((preset) => (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() =>
                                                    setMixMusicVolume(preset)
                                                }
                                                className={`border px-1.5 py-0.5 text-[10px] font-semibold ${
                                                    Math.abs(
                                                        mixMusicVolume - preset,
                                                    ) < 0.01
                                                        ? "border-accent bg-accent/15 text-accent"
                                                        : "border-main bg-secondary/20 text-main hover:bg-secondary"
                                                }`}
                                            >
                                                {Math.round(preset * 100)}%
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={1.5}
                                    step={0.01}
                                    value={mixMusicVolume}
                                    onChange={(event) =>
                                        setMixMusicVolume(
                                            Number(event.currentTarget.value),
                                        )
                                    }
                                    className="w-full accent-sky-600"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                <label className="block">
                                    <span className="mb-1 block text-[10px] font-semibold text-muted">
                                        Bỏ đầu nhạc (s)
                                    </span>
                                    <input
                                        type="number"
                                        min={0}
                                        step={0.5}
                                        value={musicTrimStartSeconds}
                                        onChange={(event) =>
                                            setMusicTrimStartSeconds(
                                                Math.max(
                                                    0,
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ) || 0,
                                                ),
                                            )
                                        }
                                        className="w-full border border-main bg-main px-2 py-1 text-[11px] text-main"
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-1 block text-[10px] font-semibold text-muted">
                                        Vào nhạc từ (s)
                                    </span>
                                    <input
                                        type="number"
                                        min={0}
                                        step={0.5}
                                        value={musicDelaySeconds}
                                        onChange={(event) =>
                                            setMusicDelaySeconds(
                                                Math.max(
                                                    0,
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ) || 0,
                                                ),
                                            )
                                        }
                                        className="w-full border border-main bg-main px-2 py-1 text-[11px] text-main"
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-1 block text-[10px] font-semibold text-muted">
                                        Fade in (s)
                                    </span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={15}
                                        step={0.5}
                                        value={fadeInSeconds}
                                        onChange={(event) =>
                                            setFadeInSeconds(
                                                Math.max(
                                                    0,
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ) || 0,
                                                ),
                                            )
                                        }
                                        className="w-full border border-main bg-main px-2 py-1 text-[11px] text-main"
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-1 block text-[10px] font-semibold text-muted">
                                        Fade out (s)
                                    </span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={15}
                                        step={0.5}
                                        value={fadeOutSeconds}
                                        onChange={(event) =>
                                            setFadeOutSeconds(
                                                Math.max(
                                                    0,
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ) || 0,
                                                ),
                                            )
                                        }
                                        className="w-full border border-main bg-main px-2 py-1 text-[11px] text-main"
                                    />
                                </label>
                            </div>

                            <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-main">
                                <input
                                    type="checkbox"
                                    checked={loopMusic}
                                    onChange={(event) =>
                                        setLoopMusic(
                                            event.currentTarget.checked,
                                        )
                                    }
                                />
                                Tự động lặp nhạc cho đến hết thời lượng video
                            </label>
                        </div>

                        <button
                            type="button"
                            onClick={() => void runMixMusic()}
                            disabled={state.status === "running"}
                            className="inline-flex w-full items-center justify-center gap-2 border border-accent bg-accent px-3 py-2.5 text-[12px] font-semibold text-on-accent hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Music className="h-4 w-4" />
                            Ghép Nhạc + Download MP4
                        </button>
                    </div>

                    <div className="space-y-3">
                        <div className="border border-main bg-main p-3">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-[12px] font-semibold text-main">
                                    Xem Trước Đồng Bộ (Nghe Thử Tỷ Lệ Voice & Nhạc)
                                </p>
                                {activePreviewMusicUrl ? (
                                    <span className="truncate text-[10px] text-accent">
                                        Nhạc:{" "}
                                        {pendingMusicFile?.name ||
                                            selectedMusicSource.replace(
                                                /^\/musics\//u,
                                                "",
                                            )}
                                    </span>
                                ) : null}
                            </div>

                            {!mixVideoUrl ? (
                                <div className="mt-2 flex aspect-video items-center justify-center border border-dashed border-main bg-secondary/20 p-4 text-center text-[11px] text-muted">
                                    Kéo thả video vào ô bên trái để nghe thử trực tiếp giọng đọc + nhạc nền trước khi xuất MP4.
                                </div>
                            ) : (
                                <div className="mt-2 space-y-2">
                                    <video
                                        ref={mixVideoRef}
                                        src={mixVideoUrl}
                                        controls
                                        className="aspect-video w-full bg-black"
                                        onLoadedMetadata={(event) => {
                                            const el = event.currentTarget;
                                            if (
                                                Number.isFinite(el.duration) &&
                                                el.duration > 0
                                            ) {
                                                setMixVideoDuration(
                                                    el.duration,
                                                );
                                            }
                                            el.muted = muteOriginalAudio;
                                            el.volume = Math.min(
                                                1,
                                                Math.max(0, mixVideoVolume),
                                            );
                                        }}
                                        onPlay={() => {
                                            trackSampleAudioRef.current?.pause();
                                            setPreviewingTrackSource(null);
                                            syncPreviewAudioToVideo(true);
                                        }}
                                        onPause={() => {
                                            mixSyncAudioRef.current?.pause();
                                        }}
                                        onSeeked={() => {
                                            syncPreviewAudioToVideo(false);
                                        }}
                                        onTimeUpdate={() => {
                                            syncPreviewAudioToVideo(false);
                                        }}
                                        onEnded={() => {
                                            mixSyncAudioRef.current?.pause();
                                        }}
                                    />
                                    {activePreviewMusicUrl ? (
                                        <audio
                                            ref={mixSyncAudioRef}
                                            src={activePreviewMusicUrl}
                                            preload="auto"
                                            loop={loopMusic}
                                            className="hidden"
                                        />
                                    ) : null}
                                    <p className="text-[10px] leading-4 text-muted">
                                        Bấm Play trên video để nghe đồng bộ Voice + Nhạc theo đúng âm lượng đã chỉnh. Khi ưng ý, bấm{" "}
                                        <strong className="text-main">
                                            Ghép Nhạc + Download MP4
                                        </strong>{" "}
                                        (xuất cực nhanh trong vài giây).
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </article>

            <div className="grid gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div className="space-y-4">
                    <article className="space-y-3 border border-main bg-secondary/20 p-4">
                        <div className="flex items-center gap-2">
                            <Scissors className="h-4 w-4 text-main" />
                            <p className="text-[12px] font-semibold text-main">
                                Split Video
                            </p>
                        </div>
                        <label className="block">
                            <span className="mb-1 block text-[10px] font-semibold text-muted">
                                Video file
                            </span>
                            <input
                                type="file"
                                accept="video/*"
                                onChange={(event) =>
                                    setVideoFile(
                                        event.currentTarget.files?.[0] ?? null,
                                    )
                                }
                                className="block w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main file:mr-2 file:border-0 file:bg-secondary file:px-2 file:py-1 file:text-[10px] file:font-semibold file:text-main"
                            />
                        </label>
                        <label className="block">
                            <span className="mb-1 block text-[10px] font-semibold text-muted">
                                Split mode
                            </span>
                            <select
                                value={mode}
                                onChange={(event) =>
                                    setMode(
                                        event.currentTarget.value as SplitMode,
                                    )
                                }
                                className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                            >
                                <option value="interval">
                                    Chia theo block thời lượng
                                </option>
                                <option value="parts">
                                    Chia đều theo số phần
                                </option>
                                <option value="head">Chỉ cắt đoạn đầu</option>
                                <option value="short">
                                    YouTube Short 9:16
                                </option>
                            </select>
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                            {SPLIT_MODE_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setMode(option.value)}
                                    className={`border px-2 py-1.5 text-left text-[10px] font-semibold ${
                                        mode === option.value
                                            ? "border-accent bg-accent/10 text-accent"
                                            : "border-main bg-main text-main hover:bg-secondary"
                                    }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        {mode === "interval" ? (
                            <label className="block">
                                <span className="mb-1 block text-[10px] font-semibold text-muted">
                                    Block duration
                                </span>
                                <select
                                    value={intervalMinutes}
                                    onChange={(event) =>
                                        setIntervalMinutes(
                                            Number(event.currentTarget.value),
                                        )
                                    }
                                    className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                                >
                                    <option value={30}>30 minutes</option>
                                    <option value={45}>45 minutes</option>
                                    <option value={60}>60 minutes</option>
                                </select>
                            </label>
                        ) : null}
                        {mode === "parts" ? (
                            <label className="block">
                                <span className="mb-1 block text-[10px] font-semibold text-muted">
                                    Number of parts
                                </span>
                                <input
                                    type="number"
                                    min={2}
                                    max={60}
                                    step={1}
                                    value={splitParts}
                                    onChange={(event) =>
                                        setSplitParts(
                                            Number(event.currentTarget.value) ||
                                                2,
                                        )
                                    }
                                    className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                                />
                            </label>
                        ) : null}
                        {mode === "head" ? (
                            <label className="block">
                                <span className="mb-1 block text-[10px] font-semibold text-muted">
                                    Head clip duration
                                </span>
                                <select
                                    value={headMinutes}
                                    onChange={(event) =>
                                        setHeadMinutes(
                                            Number(event.currentTarget.value),
                                        )
                                    }
                                    className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                                >
                                    <option value={3}>3 minutes</option>
                                    <option value={15}>15 minutes</option>
                                    <option value={30}>30 minutes</option>
                                </select>
                            </label>
                        ) : null}
                        {mode === "short" ? (
                            <div className="space-y-2">
                                <div className="flex items-center gap-1">
                                    {[60, 120, 180].map((seconds) => (
                                        <button
                                            key={seconds}
                                            type="button"
                                            onClick={() =>
                                                setShortDurationSeconds(seconds)
                                            }
                                            className={`border border-main px-2 py-1 text-[10px] font-semibold ${
                                                shortDurationSeconds === seconds
                                                    ? "bg-accent text-on-accent"
                                                    : "bg-main text-main hover:bg-secondary"
                                            }`}
                                        >
                                            {seconds / 60}m
                                        </button>
                                    ))}
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <label className="block">
                                        <span className="mb-1 block text-[10px] font-semibold text-muted">
                                            Start (seconds)
                                        </span>
                                        <input
                                            type="number"
                                            min={0}
                                            value={shortStartSeconds}
                                            onChange={(event) =>
                                                setShortStartSeconds(
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ),
                                                )
                                            }
                                            className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                                        />
                                    </label>
                                    <label className="block">
                                        <span className="mb-1 block text-[10px] font-semibold text-muted">
                                            Duration (seconds)
                                        </span>
                                        <input
                                            type="number"
                                            min={1}
                                            value={shortDurationSeconds}
                                            onChange={(event) =>
                                                setShortDurationSeconds(
                                                    Number(
                                                        event.currentTarget
                                                            .value,
                                                    ),
                                                )
                                            }
                                            className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main"
                                        />
                                    </label>
                                </div>
                            </div>
                        ) : null}
                        <button
                            type="button"
                            onClick={() => void runSplit()}
                            disabled={state.status === "running"}
                            className="inline-flex w-full items-center justify-center gap-2 border border-accent/35 bg-accent/10 px-3 py-2 text-[12px] font-semibold text-accent hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {mode === "short"
                                ? "Render Short + Download MP4"
                                : "Split + Download ZIP"}
                        </button>
                    </article>

                    <article className="space-y-3 border border-main bg-secondary/20 p-4">
                        <div className="flex items-center gap-2">
                            <Merge className="h-4 w-4 text-main" />
                            <p className="text-[12px] font-semibold text-main">
                                Merge Videos
                            </p>
                        </div>
                        <label className="block">
                            <span className="mb-1 block text-[10px] font-semibold text-muted">
                                Video files (2+)
                            </span>
                            <input
                                type="file"
                                accept="video/*"
                                onChange={(event) => {
                                    appendMergeFile(
                                        event.currentTarget.files?.[0] ?? null,
                                    );
                                    event.currentTarget.value = "";
                                }}
                                className="block w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main file:mr-2 file:border-0 file:bg-secondary file:px-2 file:py-1 file:text-[10px] file:font-semibold file:text-main"
                            />
                        </label>
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-[11px] text-muted">
                                {mergeFiles.length > 0
                                    ? `${mergeFiles.length} file(s) added`
                                    : "Chưa chọn file merge"}
                            </p>
                            {mergeFiles.length > 0 ? (
                                <button
                                    type="button"
                                    onClick={() => setMergeFiles([])}
                                    className="border border-main bg-main px-2 py-1 text-[10px] font-semibold text-main hover:bg-secondary"
                                >
                                    Clear queue
                                </button>
                            ) : null}
                        </div>
                        <button
                            type="button"
                            onClick={() => void runMerge()}
                            disabled={state.status === "running"}
                            className="inline-flex w-full items-center justify-center gap-2 border border-accent/35 bg-accent/10 px-3 py-2 text-[12px] font-semibold text-accent hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Merge + Download MP4
                        </button>
                    </article>
                </div>

                <aside className="space-y-3">
                    <div className="border border-main bg-secondary/20 p-4">
                        <p className="text-[12px] font-semibold text-main">
                            Run Output
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-muted">
                            Kết quả, trạng thái và link tải trực tiếp.
                        </p>
                    </div>

                    <section className="border border-main bg-secondary/20 p-4">
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-[12px] font-semibold text-main">
                                Merge Queue
                            </p>
                            <p className="text-[10px] text-muted">
                                Kéo thả để đổi thứ tự
                            </p>
                        </div>
                        {mergeFiles.length === 0 ? (
                            <p className="mt-1 text-[11px] text-muted">
                                Chưa có file nào trong hàng đợi merge.
                            </p>
                        ) : (
                            <div className="mt-2 max-h-56 space-y-1 overflow-y-auto border border-main bg-main p-2">
                                {mergeFiles.map((file, index) => {
                                    const metadata = mergePreviewUrls[index]
                                        ? mergeVideoMetadata[
                                              mergePreviewUrls[index]
                                          ]
                                        : undefined;
                                    return (
                                    <div
                                        key={`${file.name}-${index}-${file.size}`}
                                        draggable
                                        onDragStart={(event) => {
                                            setDraggedMergeIndex(index);
                                            event.dataTransfer.effectAllowed =
                                                "move";
                                        }}
                                        onDragOver={(event) => {
                                            event.preventDefault();
                                            event.dataTransfer.dropEffect =
                                                "move";
                                        }}
                                        onDrop={(event) => {
                                            event.preventDefault();
                                            if (draggedMergeIndex === null)
                                                return;
                                            moveMergeFile(
                                                draggedMergeIndex,
                                                index,
                                            );
                                            setDraggedMergeIndex(null);
                                        }}
                                        onDragEnd={() =>
                                            setDraggedMergeIndex(null)
                                        }
                                        className={`flex items-center gap-1.5 border px-2 py-1.5 text-[11px] text-main ${
                                            draggedMergeIndex === index
                                                ? "border-accent bg-accent/10"
                                                : "border-transparent bg-secondary/20"
                                        }`}
                                    >
                                        <GripVertical className="h-3.5 w-3.5 shrink-0 text-muted" />
                                        <span className="w-4 shrink-0 font-semibold text-muted">
                                            {index + 1}.
                                        </span>
                                        <span className="min-w-0 flex-1 truncate">
                                            {file.name}
                                        </span>
                                        {metadata?.status === "ready" ? (
                                            <span className="shrink-0 text-[9px] text-muted">
                                                {metadata.width}×
                                                {metadata.height}
                                            </span>
                                        ) : null}
                                        <button
                                            type="button"
                                            onClick={() => removeMergeFile(index)}
                                            className="shrink-0 p-0.5 text-muted hover:text-rose-600"
                                            aria-label={`Remove ${file.name}`}
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                    <section className="border border-main bg-secondary/20 p-4">
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-[12px] font-semibold text-main">
                                Merge Preview
                            </p>
                            {mergeFiles.length > 0 ? (
                                <button
                                    type="button"
                                    onClick={() => setActivePreviewIndex(0)}
                                    className="text-[10px] font-semibold text-accent hover:underline"
                                >
                                    Preview from first
                                </button>
                            ) : null}
                        </div>
                        {mergeFiles.length === 0 ||
                        !mergePreviewUrls[activePreviewIndex] ? (
                            <p className="mt-1 text-[11px] leading-5 text-muted">
                                Add videos to preview their merge order locally.
                            </p>
                        ) : (
                            <div className="mt-2">
                                <p className="mb-2 text-[10px] text-muted">
                                    Playing {activePreviewIndex + 1}/
                                    {mergeFiles.length}: {" "}
                                    {mergeFiles[activePreviewIndex]?.name}
                                </p>
                                <video
                                    key={mergePreviewUrls[activePreviewIndex]}
                                    controls
                                    autoPlay={activePreviewIndex > 0}
                                    className="aspect-video w-full bg-black"
                                    src={mergePreviewUrls[activePreviewIndex]}
                                    onEnded={() =>
                                        setActivePreviewIndex((current) =>
                                            current < mergeFiles.length - 1
                                                ? current + 1
                                                : 0,
                                        )
                                    }
                                />
                                <p className="mt-2 text-[10px] leading-4 text-muted">
                                    This is a local sequential preview only. It
                                    does not upload or merge files until you
                                    press Merge + Download MP4.
                                </p>
                            </div>
                        )}
                        {mergeFiles.length > 0 ? (
                            <div className="mt-3 border-t border-main pt-3">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-[11px] font-semibold text-main">
                                        Format Compatibility
                                    </p>
                                    {referenceMergeFormat ? (
                                        <p className="text-[10px] text-muted">
                                            Base: {referenceMergeFormat.width}×
                                            {referenceMergeFormat.height} · {" "}
                                            {formatAspectRatio(
                                                referenceMergeFormat.width,
                                                referenceMergeFormat.height,
                                            )}
                                        </p>
                                    ) : null}
                                </div>
                                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                                    {mergeFiles.map((file, index) => {
                                        const metadata = mergePreviewUrls[index]
                                            ? mergeVideoMetadata[
                                                  mergePreviewUrls[index]
                                              ]
                                            : undefined;
                                        const matchesBase =
                                            metadata?.status === "ready" &&
                                            referenceMergeFormat &&
                                            metadata.width ===
                                                referenceMergeFormat.width &&
                                            metadata.height ===
                                                referenceMergeFormat.height;
                                        return (
                                            <div
                                                key={`format-${file.name}-${index}-${file.size}`}
                                                className={`flex gap-2 border p-2 ${
                                                    matchesBase
                                                        ? "border-sky-500/70 bg-sky-500/5"
                                                        : metadata?.status ===
                                                            "ready"
                                                          ? "border-amber-500/70 bg-amber-500/5"
                                                          : "border-main bg-main"
                                                }`}
                                            >
                                                <div className="flex h-16 w-20 shrink-0 items-center justify-center border border-dashed border-main bg-secondary/30 p-1">
                                                    {metadata?.status ===
                                                    "ready" ? (
                                                        <div
                                                            className={`border-2 ${
                                                                matchesBase
                                                                    ? "border-sky-500"
                                                                    : "border-amber-500"
                                                            }`}
                                                            style={{
                                                                width:
                                                                    metadata.width >=
                                                                    metadata.height
                                                                        ? "100%"
                                                                        : `${(metadata.width / metadata.height) * 100}%`,
                                                                aspectRatio: `${metadata.width} / ${metadata.height}`,
                                                            }}
                                                        />
                                                    ) : (
                                                        <span className="text-[9px] text-muted">
                                                            ?
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="truncate text-[10px] font-semibold text-main">
                                                        {index + 1}. {file.name}
                                                    </p>
                                                    {metadata?.status === "ready" ? (
                                                        <>
                                                            <p className="mt-1 text-[10px] text-main">
                                                                {metadata.width}×
                                                                {metadata.height} · {" "}
                                                                {formatAspectRatio(
                                                                    metadata.width,
                                                                    metadata.height,
                                                                )}
                                                            </p>
                                                            <p className="text-[10px] text-muted">
                                                                {Math.round(
                                                                    metadata.durationSeconds,
                                                                )}
                                                                s
                                                            </p>
                                                            <p
                                                                className={`mt-1 text-[10px] font-semibold ${
                                                                    matchesBase
                                                                        ? "text-sky-700"
                                                                        : "text-amber-700"
                                                                }`}
                                                            >
                                                                {matchesBase
                                                                    ? "Matches base format"
                                                                    : "Different from base format"}
                                                            </p>
                                                        </>
                                                    ) : metadata?.status ===
                                                      "error" ? (
                                                        <p className="mt-1 text-[10px] text-rose-700">
                                                            Cannot read local video metadata.
                                                        </p>
                                                    ) : (
                                                        <p className="mt-1 text-[10px] text-muted">
                                                            Reading local format...
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                {referenceMergeFormat &&
                                mergePreviewUrls.some((url) => {
                                    const metadata = mergeVideoMetadata[url];
                                    return (
                                        metadata?.status === "ready" &&
                                        (metadata.width !==
                                            referenceMergeFormat.width ||
                                            metadata.height !==
                                                referenceMergeFormat.height)
                                    );
                                }) ? (
                                    <p className="mt-2 border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 text-[10px] leading-4 text-amber-800">
                                        Format mismatch: stream-copy merge may
                                        fail or create an unsuitable result.
                                        Match the same width and height before
                                        merging, or re-encode the videos first.
                                    </p>
                                ) : null}
                            </div>
                        ) : null}
                    </section>
                    <section className="border border-main bg-secondary/20 p-4">
                        <div className="flex items-center gap-2 text-[11px]">
                            <StatusText
                                status={
                                    state.status === "idle"
                                        ? "neutral"
                                        : state.status
                                }
                                className="text-[11px]"
                            />
                            <p className="text-[11px] text-muted">
                                {state.message}
                            </p>
                        </div>
                        {state.status === "success" ? (
                            <div className="mt-3 space-y-1 text-[11px] text-main">
                                <p>
                                    Artifact:{" "}
                                    <span className="font-semibold">
                                        {state.archiveName}
                                    </span>
                                </p>
                                <p>
                                    Count:{" "}
                                    <span className="font-semibold">
                                        {state.outputCount}
                                    </span>
                                </p>
                                <a
                                    href={state.downloadUrl}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
                                >
                                    <Download className="h-3.5 w-3.5" />{" "}
                                    Download trực tiếp
                                </a>
                            </div>
                        ) : null}
                    </section>
                </aside>
            </div>
        </section>
    );
}
