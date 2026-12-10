import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { DELETE, GET, POST } from "./route";

const musicDir = path.join(process.cwd(), "public", "musics");
const createdTestFiles = new Set<string>();

function trackCleanup(fileName: string) {
    createdTestFiles.add(path.join(musicDir, fileName));
}

describe("background music library API", () => {
    const prevDemoEnv = process.env.OMNIVIDEO_APP_MODE;

    afterEach(async () => {
        if (prevDemoEnv === undefined) {
            delete process.env.OMNIVIDEO_APP_MODE;
        } else {
            process.env.OMNIVIDEO_APP_MODE = prevDemoEnv;
        }
        await rm(path.join(musicDir, "zz-demo.mp3"), { force: true });
        for (const p of createdTestFiles) {
            await rm(p, { force: true });
        }
        createdTestFiles.clear();
    });

    it("lists supported public music files from public/musics", async () => {
        const name = "zz-test-dynamic-library.mp3";
        trackCleanup(name);
        await mkdir(musicDir, { recursive: true });
        await writeFile(path.join(musicDir, name), Buffer.from("mp3"));

        const response = await GET();
        const payload = await response.json();

        expect(response.status).toBe(200);
        expect(payload).toMatchObject({ ok: true });
        expect(payload.data).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    source: `/musics/${name}`,
                    label: "Zz Test Dynamic Library",
                }),
            ]),
        );
        expect(
            payload.data.every((item: { source: string }) =>
                item.source.startsWith("/musics/"),
            ),
        ).toBe(true);
    });

    it("saves uploaded music into public/musics via POST so future visits can select it directly", async () => {
        trackCleanup("zz-uploaded-chill-piano.mp3");

        const formData = new FormData();
        formData.append(
            "musicFiles",
            new File(
                [new Uint8Array([1, 2, 3, 4, 5])],
                "zz uploaded chill piano.mp3",
                { type: "audio/mpeg" },
            ),
        );

        const postRes = await POST(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "POST",
                body: formData,
            }),
        );
        const postJson = await postRes.json();

        expect(postRes.status).toBe(200);
        expect(postJson.ok).toBe(true);
        expect(postJson.data.uploaded[0]).toMatchObject({
            source: "/musics/zz-uploaded-chill-piano.mp3",
            fileName: "zz-uploaded-chill-piano.mp3",
        });

        // Subsequent GET returns the persisted track
        const getRes = await GET();
        const getJson = await getRes.json();
        expect(getJson.data).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    source: "/musics/zz-uploaded-chill-piano.mp3",
                }),
            ]),
        );
    });

    it("rejects missing or unsupported extension uploads and blocks writes in public demo mode", async () => {
        const emptyForm = new FormData();
        const missingRes = await POST(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "POST",
                body: emptyForm,
            }),
        );
        expect(missingRes.status).toBe(400);
        expect((await missingRes.json()).errorCode).toBe(
            "VAL_MUSIC_FILE_REQUIRED",
        );

        const badExtForm = new FormData();
        badExtForm.append(
            "musicFile",
            new File([new Uint8Array([9, 9])], "malware.exe", {
                type: "application/octet-stream",
            }),
        );
        const badExtRes = await POST(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "POST",
                body: badExtForm,
            }),
        );
        expect(badExtRes.status).toBe(400);
        expect((await badExtRes.json()).errorCode).toBe(
            "VAL_MUSIC_EXTENSION_UNSUPPORTED",
        );

        process.env.OMNIVIDEO_APP_MODE = "public-demo";
        trackCleanup("zz-demo.mp3");
        const demoForm = new FormData();
        demoForm.append(
            "musicFile",
            new File([new Uint8Array([1, 2])], "zz-demo.mp3", {
                type: "audio/mpeg",
            }),
        );
        const demoRes = await POST(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "POST",
                body: demoForm,
            }),
        );
        expect(demoRes.status).toBe(403);
        expect((await demoRes.json()).errorCode).toBe("DEMO_WRITE_DISABLED");
    });

    it("deletes a saved music file safely and rejects path traversal", async () => {
        const name = "zz-test-delete-me.mp3";
        trackCleanup(name);
        await mkdir(musicDir, { recursive: true });
        await writeFile(path.join(musicDir, name), Buffer.from("mp3-data"));

        const badDelRes = await DELETE(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ source: "/musics/../package.json" }),
            }),
        );
        expect(badDelRes.status).toBe(400);
        expect((await badDelRes.json()).errorCode).toBe(
            "VAL_MUSIC_SOURCE_INVALID",
        );

        const okDelRes = await DELETE(
            new Request("http://localhost:3000/api/video-processing/background-music", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ source: `/musics/${name}` }),
            }),
        );
        const okDelJson = await okDelRes.json();
        expect(okDelRes.status).toBe(200);
        expect(okDelJson.ok).toBe(true);
        expect(
            okDelJson.data.items.some(
                (it: { source: string }) => it.source === `/musics/${name}`,
            ),
        ).toBe(false);
    });
});
