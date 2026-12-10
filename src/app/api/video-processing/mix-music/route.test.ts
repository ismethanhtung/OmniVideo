import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { resolveFfmpegPath } from "@/lib/multilingual-audio/audio-extraction";

import { POST } from "./route";

describe("POST /api/video-processing/mix-music", () => {
    let fixtureDir = "";
    let videoBytes: Uint8Array;
    let musicBytes: Uint8Array;
    const savedMusicCleanupPath = path.join(
        process.cwd(),
        "public",
        "musics",
        "zz-route-mix-test-track.wav",
    );

    beforeAll(() => {
        const ffmpeg = resolveFfmpegPath();
        fixtureDir = mkdtempSync(
            path.join(os.tmpdir(), "omnivideo-mix-route-"),
        );

        const videoPath = path.join(fixtureDir, "clip.mp4");
        execFileSync(
            ffmpeg,
            [
                "-y",
                "-f",
                "lavfi",
                "-i",
                "color=c=black:s=320x180:r=15:d=1.5",
                "-f",
                "lavfi",
                "-i",
                "sine=frequency=330:sample_rate=48000:duration=1.5",
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "aac",
                "-shortest",
                videoPath,
            ],
            { stdio: "pipe" },
        );
        videoBytes = new Uint8Array(readFileSync(videoPath));

        const musicPath = path.join(fixtureDir, "bgm.wav");
        execFileSync(
            ffmpeg,
            [
                "-y",
                "-f",
                "lavfi",
                "-i",
                "sine=frequency=220:sample_rate=48000:duration=1.0",
                "-ac",
                "2",
                musicPath,
            ],
            { stdio: "pipe" },
        );
        musicBytes = new Uint8Array(readFileSync(musicPath));
    });

    afterEach(async () => {
        await rm(savedMusicCleanupPath, { force: true });
    });

    afterAll(() => {
        if (fixtureDir) {
            rmSync(fixtureDir, { recursive: true, force: true });
        }
    });

    it("mixes uploaded video + music, persists music to public/musics, and returns downloadUrl", async () => {
        const formData = new FormData();
        formData.set(
            "videoFile",
            new File([Buffer.from(videoBytes)], "episode-test.mp4", {
                type: "video/mp4",
            }),
        );
        formData.set(
            "musicFile",
            new File([Buffer.from(musicBytes)], "zz-route-mix-test-track.wav", {
                type: "audio/wav",
            }),
        );
        formData.set("videoVolume", "1");
        formData.set("musicVolume", "0.18");
        formData.set("loopMusic", "true");

        const res = await POST(
            new Request("http://localhost:3000/api/video-processing/mix-music", {
                method: "POST",
                body: formData,
            }),
        );
        const json = await res.json();

        expect(res.status).toBe(200);
        expect(json.ok).toBe(true);
        expect(json.data.fileName).toBe("episode-test-with-music.mp4");
        expect(json.data.downloadUrl).toMatch(
            /^\/api\/video-processing\/split\/download\//u,
        );
        expect(json.data.savedMusic).toMatchObject({
            source: "/musics/zz-route-mix-test-track.wav",
        });
    });

    it("returns 400 when videoFile or music selection is missing", async () => {
        const noVideoForm = new FormData();
        noVideoForm.set("musicSource", "/musics/1.mp3");
        const noVideoRes = await POST(
            new Request("http://localhost:3000/api/video-processing/mix-music", {
                method: "POST",
                body: noVideoForm,
            }),
        );
        expect(noVideoRes.status).toBe(400);
        expect((await noVideoRes.json()).errorCode).toBe(
            "VAL_VIDEO_FILE_REQUIRED",
        );

        const noMusicForm = new FormData();
        noMusicForm.set(
            "videoFile",
            new File([Buffer.from(videoBytes)], "episode.mp4", {
                type: "video/mp4",
            }),
        );
        const noMusicRes = await POST(
            new Request("http://localhost:3000/api/video-processing/mix-music", {
                method: "POST",
                body: noMusicForm,
            }),
        );
        expect(noMusicRes.status).toBe(400);
        expect((await noMusicRes.json()).errorCode).toBe("VAL_MUSIC_REQUIRED");
    });
});
