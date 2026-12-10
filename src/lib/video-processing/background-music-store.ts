import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

import {
    VIDEO_BACKGROUND_MUSIC_LIBRARY,
    isSafePublicMusicSource,
} from "./background-music";

export const SUPPORTED_MUSIC_EXTENSIONS = new Set([
    ".aac",
    ".flac",
    ".m4a",
    ".mp3",
    ".ogg",
    ".wav",
]);

export type SavedBackgroundMusicItem = {
    source: string;
    label: string;
    fileName?: string;
    sizeBytes?: number;
    updatedAtMs?: number;
};

export class BackgroundMusicStoreError extends Error {
    constructor(
        public readonly code:
            | "VAL_MUSIC_FILE_REQUIRED"
            | "VAL_MUSIC_EXTENSION_UNSUPPORTED"
            | "VAL_MUSIC_SOURCE_INVALID"
            | "SYS_BACKGROUND_MUSIC_FAILED",
        message: string,
        public readonly status = 400,
    ) {
        super(message);
        this.name = "BackgroundMusicStoreError";
    }
}

export function getPublicMusicDir(customRootDir?: string) {
    return customRootDir
        ? path.resolve(customRootDir)
        : path.join(process.cwd(), "public", "musics");
}

export function titleFromMusicFileName(fileName: string) {
    return fileName
        .replace(/\.[^.]+$/u, "")
        .replace(/[_-]+/gu, " ")
        .replace(/\s+/gu, " ")
        .trim()
        .replace(/\b\w/gu, (letter) => letter.toUpperCase());
}

export function sanitizeMusicFileName(rawFileName: string) {
    const trimmed = rawFileName.trim();
    const ext = path.extname(trimmed).toLowerCase();
    if (!SUPPORTED_MUSIC_EXTENSIONS.has(ext)) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_EXTENSION_UNSUPPORTED",
            `Định dạng nhạc không hỗ trợ (${ext || "unknown"}). Hỗ trợ: .mp3, .wav, .m4a, .aac, .ogg, .flac.`,
            400,
        );
    }

    const rawBase = path.basename(trimmed, path.extname(trimmed));
    const safeBase =
        rawBase
            .normalize("NFC")
            .replace(/[\\/:*?"<>|\0]+/gu, "-")
            .replace(/\s+/gu, "-")
            .replace(/-+/gu, "-")
            .replace(/^\.+|\.+$/gu, "")
            .replace(/^-+|-+$/gu, "")
            .slice(0, 96) || "track";

    const finalName = `${safeBase}${ext}`;
    const source = `/musics/${finalName}`;
    if (!isSafePublicMusicSource(source)) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_SOURCE_INVALID",
            "Tên file nhạc không hợp lệ.",
            400,
        );
    }
    return { fileName: finalName, source, ext };
}

export async function listSavedBackgroundMusic(options?: {
    musicDir?: string;
    includeFallbackWhenEmpty?: boolean;
}): Promise<SavedBackgroundMusicItem[]> {
    const musicDir = getPublicMusicDir(options?.musicDir);
    const entries = await readdir(musicDir, { withFileTypes: true }).catch(
        () => [],
    );

    const items: SavedBackgroundMusicItem[] = [];
    for (const entry of entries) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (!SUPPORTED_MUSIC_EXTENSIONS.has(ext)) continue;
        const source = `/musics/${entry.name}`;
        if (!isSafePublicMusicSource(source)) continue;

        const fullPath = path.join(musicDir, entry.name);
        const fileStat = await stat(fullPath).catch(() => null);
        items.push({
            source,
            label: titleFromMusicFileName(entry.name),
            fileName: entry.name,
            sizeBytes: fileStat?.size,
            updatedAtMs: fileStat?.mtimeMs,
        });
    }

    items.sort((a, b) => a.label.localeCompare(b.label));

    if (items.length === 0 && (options?.includeFallbackWhenEmpty ?? true)) {
        return VIDEO_BACKGROUND_MUSIC_LIBRARY.map((item) => ({ ...item }));
    }
    return items;
}

export async function saveUploadedBackgroundMusic(input: {
    fileName: string;
    fileBytes: Uint8Array;
    musicDir?: string;
}): Promise<SavedBackgroundMusicItem> {
    if (!input.fileBytes || input.fileBytes.byteLength === 0) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_FILE_REQUIRED",
            "File nhạc tải lên đang rỗng.",
            400,
        );
    }

    const { fileName, source } = sanitizeMusicFileName(
        input.fileName || "music.mp3",
    );
    const musicDir = getPublicMusicDir(input.musicDir);
    await mkdir(musicDir, { recursive: true });

    const targetPath = path.join(musicDir, fileName);
    await writeFile(targetPath, input.fileBytes);
    const fileStat = await stat(targetPath).catch(() => null);

    return {
        source,
        label: titleFromMusicFileName(fileName),
        fileName,
        sizeBytes: fileStat?.size ?? input.fileBytes.byteLength,
        updatedAtMs: fileStat?.mtimeMs ?? Date.now(),
    };
}

export async function deleteSavedBackgroundMusic(input: {
    source: string;
    musicDir?: string;
}): Promise<void> {
    const trimmed = (input.source || "").trim();
    if (!isSafePublicMusicSource(trimmed)) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_SOURCE_INVALID",
            "Đường dẫn nhạc cần xóa không hợp lệ.",
            400,
        );
    }
    const relativeName = trimmed.replace(/^\/musics\//u, "");
    if (!relativeName || relativeName.includes("/")) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_SOURCE_INVALID",
            "Chỉ cho phép xóa file nhạc trực tiếp trong thư mục public/musics.",
            400,
        );
    }
    const musicDir = getPublicMusicDir(input.musicDir);
    await rm(path.join(musicDir, relativeName), { force: true });
}

export function resolveSavedMusicDiskPath(
    source: string,
    customMusicDir?: string,
): string {
    const trimmed = (source || "").trim();
    if (!isSafePublicMusicSource(trimmed)) {
        throw new BackgroundMusicStoreError(
            "VAL_MUSIC_SOURCE_INVALID",
            "Nguồn nhạc đã lưu không hợp lệ.",
            400,
        );
    }
    const relativeFromMusics = trimmed.replace(/^\/musics\//u, "");
    const musicDir = getPublicMusicDir(customMusicDir);
    return path.join(musicDir, relativeFromMusics);
}
