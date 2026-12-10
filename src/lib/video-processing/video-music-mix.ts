import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import {
    parseFfmpegDurationSeconds,
    resolveFfmpegPath,
} from "@/lib/multilingual-audio/audio-extraction";

import {
    BackgroundMusicStoreError,
    SUPPORTED_MUSIC_EXTENSIONS,
    resolveSavedMusicDiskPath,
} from "./background-music-store";

export type VideoMusicMixErrorCode =
    | "VAL_VIDEO_FILE_REQUIRED"
    | "VAL_VIDEO_INVALID"
    | "VAL_MUSIC_REQUIRED"
    | "VAL_MUSIC_INVALID"
    | "VAL_MUSIC_NOT_FOUND"
    | "SYS_VIDEO_MUSIC_MIX_FAILED";

export class VideoMusicMixError extends Error {
    constructor(
        public readonly code: VideoMusicMixErrorCode,
        message: string,
        public readonly status = 400,
    ) {
        super(message);
        this.name = "VideoMusicMixError";
    }
}

export type VideoMusicMixInput = {
    videoFileName: string;
    videoBytes?: Uint8Array;
    videoFilePath?: string;
    musicFileName?: string;
    musicBytes?: Uint8Array;
    musicSource?: string;
    musicDir?: string;
    videoVolume?: number;
    musicVolume?: number;
    muteOriginalAudio?: boolean;
    loopMusic?: boolean;
    musicTrimStartSeconds?: number;
    musicDelaySeconds?: number;
    fadeInSeconds?: number;
    fadeOutSeconds?: number;
};

function sanitizeBaseName(fileName: string) {
    const raw = fileName.replace(/\.[^.]+$/u, "");
    return (
        raw
            .replace(/[\\/:*?"<>|]+/gu, "-")
            .replace(/\s+/gu, " ")
            .trim()
            .slice(0, 110) || "video"
    );
}

function safeVideoExtension(fileName: string) {
    const ext = path.extname(fileName).toLowerCase();
    return /^\.[a-z0-9]{2,5}$/u.test(ext) ? ext : ".mp4";
}

function clampNumber(
    value: unknown,
    min: number,
    max: number,
    fallback: number,
) {
    const num = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
}

function fmtSec(value: number) {
    const safe = Number.isFinite(value) && value >= 0 ? value : 0;
    return safe.toFixed(3);
}

async function inspectMediaWithFfmpeg(ffmpegPath: string, filePath: string) {
    const stderr = await new Promise<string>((resolve, reject) => {
        const child = spawn(ffmpegPath, ["-hide_banner", "-i", filePath], {
            stdio: ["ignore", "ignore", "pipe"],
        });
        let err = "";
        child.stderr?.on("data", (chunk: Buffer) => {
            err += chunk.toString("utf8");
        });
        child.on("error", reject);
        child.on("close", () => resolve(err));
    });

    return {
        durationSeconds: parseFfmpegDurationSeconds(stderr),
        hasVideo: /Stream #\d+:\d+.*:\s*Video:/iu.test(stderr),
        hasAudio: /Stream #\d+:\d+.*:\s*Audio:/iu.test(stderr),
        rawStderr: stderr,
    };
}

async function runFfmpegProcess(ffmpegPath: string, args: string[]) {
    await new Promise<void>((resolve, reject) => {
        const child = spawn(ffmpegPath, args, {
            stdio: ["ignore", "ignore", "pipe"],
        });
        let stderr = "";
        child.stderr?.on("data", (chunk: Buffer) => {
            stderr += chunk.toString("utf8");
        });
        child.on("error", reject);
        child.on("close", (code) => {
            if (code === 0) {
                resolve();
                return;
            }
            reject(
                new Error(stderr.trim() || `ffmpeg exited with code ${code}`),
            );
        });
    });
}

export function buildVideoMusicMixFilterGraph(options: {
    videoDurationSeconds: number;
    musicDurationSeconds?: number;
    hasOriginalAudio: boolean;
    muteOriginalAudio: boolean;
    videoVolume: number;
    musicVolume: number;
    loopMusic: boolean;
    musicTrimStartSeconds: number;
    musicDelaySeconds: number;
    fadeInSeconds: number;
    fadeOutSeconds: number;
}) {
    const videoDur = Math.max(0.1, options.videoDurationSeconds);
    const delaySec = clampNumber(
        options.musicDelaySeconds,
        0,
        Math.max(0, videoDur - 0.05),
        0,
    );
    const activeDur = Math.max(0.05, videoDur - delaySec);
    const trimStart = Math.max(0, options.musicTrimStartSeconds);

    const bgmChain: string[] = [
        "[1:a:0]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo",
    ];

    if (trimStart > 0.001) {
        bgmChain.push(`atrim=start=${fmtSec(trimStart)}`, "asetpts=PTS-STARTPTS");
    }

    bgmChain.push(`atrim=0:${fmtSec(activeDur)}`, "asetpts=PTS-STARTPTS");
    bgmChain.push(`volume=${options.musicVolume.toFixed(4)}`);

    const rawMusicSpan =
        !options.loopMusic &&
        options.musicDurationSeconds &&
        options.musicDurationSeconds > trimStart
            ? Math.min(activeDur, options.musicDurationSeconds - trimStart)
            : activeDur;
    const effectivePlayDur = Math.max(0.05, rawMusicSpan);

    if (options.fadeInSeconds > 0.01) {
        const fadeIn = Math.min(options.fadeInSeconds, effectivePlayDur);
        bgmChain.push(`afade=t=in:st=0:d=${fmtSec(fadeIn)}`);
    }

    if (options.fadeOutSeconds > 0.01) {
        const fadeOut = Math.min(options.fadeOutSeconds, effectivePlayDur);
        const fadeOutStart = Math.max(0, effectivePlayDur - fadeOut);
        bgmChain.push(
            `afade=t=out:st=${fmtSec(fadeOutStart)}:d=${fmtSec(fadeOut)}`,
        );
    }

    if (delaySec > 0.001) {
        const delayMs = Math.round(delaySec * 1000);
        bgmChain.push(`adelay=${delayMs}|${delayMs}`);
    }

    bgmChain.push(
        `apad=whole_dur=${fmtSec(videoDur)}`,
        `atrim=0:${fmtSec(videoDur)}`,
        "asetpts=PTS-STARTPTS[bgm]",
    );

    const includeOriginalVoice =
        options.hasOriginalAudio &&
        !options.muteOriginalAudio &&
        options.videoVolume > 0.001;

    if (includeOriginalVoice) {
        const voiceChain = `[0:a:0]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=${options.videoVolume.toFixed(4)}[va]`;
        const mixChain =
            "[va][bgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]";
        return `${bgmChain.join(",")};${voiceChain};${mixChain}`;
    }

    return `${bgmChain.join(",")};[bgm]anull[aout]`;
}

export async function runVideoMusicMix(input: VideoMusicMixInput) {
    const hasVideoBytes = Boolean(
        input.videoBytes && input.videoBytes.byteLength > 0,
    );
    const hasVideoPath = Boolean(
        input.videoFilePath && existsSync(input.videoFilePath),
    );
    if (!hasVideoBytes && !hasVideoPath) {
        throw new VideoMusicMixError(
            "VAL_VIDEO_FILE_REQUIRED",
            "Vui lòng chọn hoặc kéo thả video trước khi ghép nhạc.",
            400,
        );
    }

    const hasMusicBytes = Boolean(
        input.musicBytes && input.musicBytes.byteLength > 0,
    );
    const hasMusicSource = Boolean(input.musicSource?.trim());
    if (!hasMusicBytes && !hasMusicSource) {
        throw new VideoMusicMixError(
            "VAL_MUSIC_REQUIRED",
            "Vui lòng kéo thả file nhạc hoặc chọn 1 bài nhạc đã lưu trong thư viện.",
            400,
        );
    }

    const videoVolume = clampNumber(input.videoVolume, 0, 2.5, 1.0);
    const musicVolume = clampNumber(input.musicVolume, 0, 2.0, 0.18);
    const muteOriginalAudio = Boolean(input.muteOriginalAudio);
    const loopMusic = input.loopMusic !== false;
    const musicTrimStartSeconds = clampNumber(
        input.musicTrimStartSeconds,
        0,
        7200,
        0,
    );
    const musicDelaySeconds = clampNumber(input.musicDelaySeconds, 0, 7200, 0);
    const fadeInSeconds = clampNumber(input.fadeInSeconds, 0, 30, 1.5);
    const fadeOutSeconds = clampNumber(input.fadeOutSeconds, 0, 30, 2.5);

    const baseName = sanitizeBaseName(input.videoFileName || "video");
    const workDir = path.join(tmpdir(), `omnivideo-mix-music-${randomUUID()}`);
    const outputName = `${baseName}-with-music.mp4`;
    const outputPath = path.join(workDir, outputName);

    try {
        await mkdir(workDir, { recursive: true });

        let videoPath = input.videoFilePath ?? "";
        if (!videoPath) {
            videoPath = path.join(
                workDir,
                `input-video${safeVideoExtension(input.videoFileName || "video.mp4")}`,
            );
            await writeFile(videoPath, input.videoBytes as Uint8Array);
        }

        let musicPath = "";
        if (hasMusicBytes) {
            const ext = path
                .extname(input.musicFileName || "music.mp3")
                .toLowerCase();
            if (!SUPPORTED_MUSIC_EXTENSIONS.has(ext)) {
                throw new VideoMusicMixError(
                    "VAL_MUSIC_INVALID",
                    `Định dạng nhạc không hỗ trợ (${ext || "unknown"}).`,
                    400,
                );
            }
            musicPath = path.join(workDir, `input-music${ext}`);
            await writeFile(musicPath, input.musicBytes as Uint8Array);
        } else {
            try {
                musicPath = resolveSavedMusicDiskPath(
                    input.musicSource || "",
                    input.musicDir,
                );
            } catch (err) {
                if (err instanceof BackgroundMusicStoreError) {
                    throw new VideoMusicMixError(
                        "VAL_MUSIC_INVALID",
                        err.message,
                        400,
                    );
                }
                throw err;
            }
            if (!existsSync(musicPath)) {
                throw new VideoMusicMixError(
                    "VAL_MUSIC_NOT_FOUND",
                    `Không tìm thấy bài nhạc đã chọn (${input.musicSource}).`,
                    404,
                );
            }
        }

        const ffmpegPath = resolveFfmpegPath();
        const videoInfo = await inspectMediaWithFfmpeg(ffmpegPath, videoPath);
        if (!videoInfo.hasVideo || !videoInfo.durationSeconds) {
            throw new VideoMusicMixError(
                "VAL_VIDEO_INVALID",
                "File tải lên không phải video hợp lệ hoặc không đọc được thời lượng.",
                400,
            );
        }

        const musicInfo = await inspectMediaWithFfmpeg(ffmpegPath, musicPath);
        if (!musicInfo.hasAudio) {
            throw new VideoMusicMixError(
                "VAL_MUSIC_INVALID",
                "File nhạc không chứa luồng âm thanh hợp lệ.",
                400,
            );
        }

        const filterGraph = buildVideoMusicMixFilterGraph({
            videoDurationSeconds: videoInfo.durationSeconds,
            musicDurationSeconds: musicInfo.durationSeconds,
            hasOriginalAudio: videoInfo.hasAudio,
            muteOriginalAudio,
            videoVolume,
            musicVolume,
            loopMusic,
            musicTrimStartSeconds,
            musicDelaySeconds,
            fadeInSeconds,
            fadeOutSeconds,
        });

        const ffmpegArgs = [
            "-y",
            "-i",
            videoPath,
            ...(loopMusic ? ["-stream_loop", "-1"] : []),
            "-i",
            musicPath,
            "-filter_complex",
            filterGraph,
            "-map",
            "0:v:0",
            "-map",
            "[aout]",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-t",
            fmtSec(videoInfo.durationSeconds),
            "-movflags",
            "+faststart",
            outputPath,
        ];

        await runFfmpegProcess(ffmpegPath, ffmpegArgs);
        const outStat = await stat(outputPath);

        return {
            outputPath,
            outputName,
            durationSeconds: videoInfo.durationSeconds,
            hadOriginalAudio: videoInfo.hasAudio,
            byteLength: outStat.size,
            cleanup: async () => {
                await rm(workDir, { recursive: true, force: true });
            },
        };
    } catch (error) {
        await rm(workDir, { recursive: true, force: true }).catch(
            () => undefined,
        );
        if (error instanceof VideoMusicMixError) throw error;
        throw new VideoMusicMixError(
            "SYS_VIDEO_MUSIC_MIX_FAILED",
            error instanceof Error
                ? error.message
                : "Ghép nhạc vào video thất bại.",
            500,
        );
    }
}
