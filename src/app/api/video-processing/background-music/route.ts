import { NextResponse } from "next/server";

import { requireWriteAccess } from "@/lib/access-control/route-guards";
import {
    BackgroundMusicStoreError,
    deleteSavedBackgroundMusic,
    listSavedBackgroundMusic,
    saveUploadedBackgroundMusic,
} from "@/lib/video-processing/background-music-store";

export const runtime = "nodejs";

export async function GET() {
    try {
        const data = await listSavedBackgroundMusic({
            includeFallbackWhenEmpty: true,
        });
        return NextResponse.json({
            ok: true,
            data,
        });
    } catch (error) {
        return NextResponse.json(
            {
                ok: false,
                errorCode: "SYS_BACKGROUND_MUSIC_LIST_FAILED",
                error:
                    error instanceof Error
                        ? error.message
                        : "Background music list failed.",
            },
            { status: 500 },
        );
    }
}

export async function POST(request: Request) {
    try {
        const denied = requireWriteAccess(request);
        if (denied) return denied;

        const formData = await request.formData();
        const rawEntries = [
            ...formData.getAll("musicFile"),
            ...formData.getAll("musicFiles"),
        ].filter((entry): entry is File => entry instanceof File);

        if (rawEntries.length === 0) {
            throw new BackgroundMusicStoreError(
                "VAL_MUSIC_FILE_REQUIRED",
                "Vui lòng kéo thả hoặc chọn ít nhất 1 file nhạc (.mp3, .wav, .m4a, .aac, .ogg, .flac).",
                400,
            );
        }

        const uploaded = [];
        for (const file of rawEntries) {
            const saved = await saveUploadedBackgroundMusic({
                fileName: file.name || "track.mp3",
                fileBytes: new Uint8Array(await file.arrayBuffer()),
            });
            uploaded.push(saved);
        }

        const items = await listSavedBackgroundMusic({
            includeFallbackWhenEmpty: true,
        });

        return NextResponse.json({
            ok: true,
            data: {
                uploaded,
                items,
            },
        });
    } catch (error) {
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
                errorCode: "SYS_BACKGROUND_MUSIC_UPLOAD_FAILED",
                error:
                    error instanceof Error
                        ? error.message
                        : "Background music upload failed.",
            },
            { status: 500 },
        );
    }
}

export async function DELETE(request: Request) {
    try {
        const denied = requireWriteAccess(request);
        if (denied) return denied;

        const body = (await request.json().catch(() => ({}))) as {
            source?: unknown;
        };
        const source = typeof body.source === "string" ? body.source : "";
        await deleteSavedBackgroundMusic({ source });
        const items = await listSavedBackgroundMusic({
            includeFallbackWhenEmpty: true,
        });

        return NextResponse.json({
            ok: true,
            data: {
                deletedSource: source,
                items,
            },
        });
    } catch (error) {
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
                errorCode: "SYS_BACKGROUND_MUSIC_DELETE_FAILED",
                error:
                    error instanceof Error
                        ? error.message
                        : "Background music delete failed.",
            },
            { status: 500 },
        );
    }
}
