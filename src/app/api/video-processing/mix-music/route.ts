import { NextResponse } from "next/server";

import {
    applyDemoRateLimit,
    requireWriteAccess,
} from "@/lib/access-control/route-guards";
import {
    BackgroundMusicStoreError,
    saveUploadedBackgroundMusic,
} from "@/lib/video-processing/background-music-store";
import { putSplitDownloadEntry } from "@/lib/video-processing/split-download-store";
import {
    VideoMusicMixError,
    runVideoMusicMix,
} from "@/lib/video-processing/video-music-mix";

export const runtime = "nodejs";

function parseOptionalNumber(raw: FormDataEntryValue | null) {
    if (typeof raw !== "string" || !raw.trim()) return undefined;
    const num = Number(raw);
    return Number.isFinite(num) ? num : undefined;
}

function parseOptionalBoolean(
    raw: FormDataEntryValue | null,
    fallback: boolean,
) {
    if (typeof raw !== "string") return fallback;
    if (raw === "true" || raw === "1") return true;
    if (raw === "false" || raw === "0") return false;
    return fallback;
}

export async function POST(request: Request) {
    try {
        const rateLimited = applyDemoRateLimit(request, "video-tools");
        if (rateLimited) return rateLimited;

        const formData = await request.formData();
        const videoEntry = formData.get("videoFile");
        const musicEntry = formData.get("musicFile");
        const musicSourceRaw = formData.get("musicSource");
        const saveMusicToLibrary = parseOptionalBoolean(
            formData.get("saveMusicToLibrary"),
            true,
        );

        const videoFile = videoEntry instanceof File ? videoEntry : null;
        const musicFile = musicEntry instanceof File ? musicEntry : null;
        const musicSource =
            typeof musicSourceRaw === "string" ? musicSourceRaw.trim() : "";

        let musicBytes: Uint8Array | undefined;
        let savedMusicItem:
            | {
                  source: string;
                  label: string;
                  fileName?: string;
                  sizeBytes?: number;
              }
            | undefined;

        if (musicFile && musicFile.size > 0) {
            musicBytes = new Uint8Array(await musicFile.arrayBuffer());
            if (saveMusicToLibrary && requireWriteAccess(request) === null) {
                savedMusicItem = await saveUploadedBackgroundMusic({
                    fileName: musicFile.name || "track.mp3",
                    fileBytes: musicBytes,
                });
            }
        }

        const output = await runVideoMusicMix({
            videoFileName: videoFile?.name || "video.mp4",
            videoBytes: videoFile
                ? new Uint8Array(await videoFile.arrayBuffer())
                : undefined,
            musicFileName: musicFile?.name || undefined,
            musicBytes,
            musicSource: savedMusicItem?.source || musicSource || undefined,
            videoVolume: parseOptionalNumber(formData.get("videoVolume")),
            musicVolume: parseOptionalNumber(formData.get("musicVolume")),
            muteOriginalAudio: parseOptionalBoolean(
                formData.get("muteOriginalAudio"),
                false,
            ),
            loopMusic: parseOptionalBoolean(formData.get("loopMusic"), true),
            musicTrimStartSeconds: parseOptionalNumber(
                formData.get("musicTrimStartSeconds"),
            ),
            musicDelaySeconds: parseOptionalNumber(
                formData.get("musicDelaySeconds"),
            ),
            fadeInSeconds: parseOptionalNumber(formData.get("fadeInSeconds")),
            fadeOutSeconds: parseOptionalNumber(formData.get("fadeOutSeconds")),
        });

        const download = await putSplitDownloadEntry({
            filePath: output.outputPath,
            fileName: output.outputName,
            mimeType: "video/mp4",
        });

        return NextResponse.json({
            ok: true,
            data: {
                fileName: output.outputName,
                downloadId: download.id,
                downloadUrl: `/api/video-processing/split/download/${download.id}`,
                durationSeconds: output.durationSeconds,
                byteLength: output.byteLength,
                savedMusic: savedMusicItem ?? null,
            },
        });
    } catch (error) {
        if (error instanceof VideoMusicMixError) {
            return NextResponse.json(
                {
                    ok: false,
                    errorCode: error.code,
                    error: error.message,
                },
                { status: error.status },
            );
        }
        if (error instanceof BackgroundMusicStoreError) {
            return NextResponse.json(
                {
                    ok: false,
                    errorCode: error.code,
                    error: error.message,
                },
                { status: error.status },
            );
        }
        return NextResponse.json(
            {
                ok: false,
                errorCode: "SYS_VIDEO_MUSIC_MIX_FAILED",
                error:
                    error instanceof Error
                        ? error.message
                        : "Ghép nhạc vào video thất bại.",
            },
            { status: 500 },
        );
    }
}
