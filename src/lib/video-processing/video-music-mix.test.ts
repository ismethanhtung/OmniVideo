import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { resolveFfmpegPath } from "@/lib/multilingual-audio/audio-extraction";

import {
    VideoMusicMixError,
    buildVideoMusicMixFilterGraph,
    runVideoMusicMix,
} from "./video-music-mix";

describe("video-music-mix engine", () => {
    let fixtureDir = "";
    let voiceVideoBytes: Uint8Array;
    let silentVideoBytes: Uint8Array;
    let musicWavPath = "";
    let musicWavBytes: Uint8Array;

    beforeAll(() => {
        const ffmpeg = resolveFfmpegPath();
        fixtureDir = mkdtempSync(path.join(os.tmpdir(), "omnivideo-mix-test-"));

        const voiceVideoPath = path.join(fixtureDir, "voice-video.mp4");
        execFileSync(
            ffmpeg,
            [
                "-y",
                "-f",
                "lavfi",
                "-i",
                "color=c=black:s=320x180:r=15:d=2.0",
                "-f",
                "lavfi",
                "-i",
                "sine=frequency=440:sample_rate=48000:duration=2.0",
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "aac",
                "-shortest",
                voiceVideoPath,
            ],
            { stdio: "pipe" },
        );
        voiceVideoBytes = new Uint8Array(readFileSync(voiceVideoPath));

        const silentVideoPath = path.join(fixtureDir, "silent-video.mp4");
        execFileSync(
            ffmpeg,
            [
                "-y",
                "-f",
                "lavfi",
                "-i",
                "color=c=navy:s=320x180:r=15:d=2.0",
                "-c:v",
                "libx264",
                "-pix_fmt",
                "yuv420p",
                silentVideoPath,
            ],
            { stdio: "pipe" },
        );
        silentVideoBytes = new Uint8Array(readFileSync(silentVideoPath));

        musicWavPath = path.join(fixtureDir, "short-bgm.wav");
        execFileSync(
            ffmpeg,
            [
                "-y",
                "-f",
                "lavfi",
                "-i",
                "sine=frequency=261.63:sample_rate=48000:duration=0.8",
                "-ac",
                "2",
                musicWavPath,
            ],
            { stdio: "pipe" },
        );
        musicWavBytes = new Uint8Array(readFileSync(musicWavPath));
    });

    afterAll(() => {
        if (fixtureDir) {
            rmSync(fixtureDir, { recursive: true, force: true });
        }
    });

    it("builds a non-normalizing amix filtergraph preserving 100% original voice level", () => {
        const graph = buildVideoMusicMixFilterGraph({
            videoDurationSeconds: 12,
            hasOriginalAudio: true,
            muteOriginalAudio: false,
            videoVolume: 1.0,
            musicVolume: 0.18,
            loopMusic: true,
            musicTrimStartSeconds: 1.5,
            musicDelaySeconds: 2.0,
            fadeInSeconds: 1.0,
            fadeOutSeconds: 2.0,
        });
        expect(graph).toContain("atrim=start=1.500");
        expect(graph).toContain("volume=0.1800");
        expect(graph).toContain("adelay=2000|2000");
        expect(graph).toContain(
            "amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]",
        );
    });

    it("mixes a video with voiceover and loops a shorter saved music track seamlessly", async () => {
        const out = await runVideoMusicMix({
            videoFileName: "ep27-demo.mp4",
            videoBytes: voiceVideoBytes,
            musicSource: "/musics/short-bgm.wav",
            musicDir: fixtureDir,
            videoVolume: 1.0,
            musicVolume: 0.2,
            loopMusic: true,
            fadeInSeconds: 0.3,
            fadeOutSeconds: 0.4,
        });

        try {
            expect(out.outputName).toBe("ep27-demo-with-music.mp4");
            expect(out.hadOriginalAudio).toBe(true);
            expect(out.durationSeconds).toBeGreaterThan(1.8);
            expect(out.byteLength).toBeGreaterThan(1000);
        } finally {
            await out.cleanup();
        }
    });

    it("adds music cleanly to a silent video or when original audio is muted", async () => {
        const out = await runVideoMusicMix({
            videoFileName: "silent-cut.mp4",
            videoBytes: silentVideoBytes,
            musicFileName: "bgm.wav",
            musicBytes: musicWavBytes,
            muteOriginalAudio: true,
            musicVolume: 0.35,
            loopMusic: true,
        });

        try {
            expect(out.hadOriginalAudio).toBe(false);
            expect(out.byteLength).toBeGreaterThan(1000);
        } finally {
            await out.cleanup();
        }
    });

    it("throws structured validation errors for missing video, missing music, or missing saved track", async () => {
        await expect(
            runVideoMusicMix({
                videoFileName: "none.mp4",
                musicSource: "/musics/short-bgm.wav",
                musicDir: fixtureDir,
            }),
        ).rejects.toMatchObject({
            code: "VAL_VIDEO_FILE_REQUIRED",
            status: 400,
        });

        await expect(
            runVideoMusicMix({
                videoFileName: "v.mp4",
                videoBytes: voiceVideoBytes,
            }),
        ).rejects.toMatchObject({
            code: "VAL_MUSIC_REQUIRED",
            status: 400,
        });

        await expect(
            runVideoMusicMix({
                videoFileName: "v.mp4",
                videoBytes: voiceVideoBytes,
                musicSource: "/musics/does-not-exist.mp3",
                musicDir: fixtureDir,
            }),
        ).rejects.toMatchObject({
            code: "VAL_MUSIC_NOT_FOUND",
            status: 404,
        });
    });
});
