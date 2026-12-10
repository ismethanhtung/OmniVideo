import { describe, expect, it, vi } from "vitest";

import {
  extractChatText,
  extractMediaOutputs,
  listMetaMuseModels,
  MetaMuseError,
  normalizeMetaMuseBaseUrl,
  resolveMetaMuseApiKey,
  runMetaMuseChat,
  runMetaMuseMedia,
} from "./meta-muse";

describe("meta-muse client", () => {
  it("normalizes valid HTTPS and localhost URLs and rejects invalid protocols", () => {
    expect(normalizeMetaMuseBaseUrl("https://api.meta.ai/v1/")).toBe(
      "https://api.meta.ai/v1",
    );
    expect(normalizeMetaMuseBaseUrl("http://localhost:8080/v1/")).toBe(
      "http://localhost:8080/v1",
    );
    expect(() => normalizeMetaMuseBaseUrl("ftp://api.meta.ai/v1")).toThrow(
      MetaMuseError,
    );
    expect(() => normalizeMetaMuseBaseUrl("not-a-url")).toThrow(MetaMuseError);
  });

  it("requires an API key when env var is unset", () => {
    const prev = process.env.META_MODEL_API_KEY;
    delete process.env.META_MODEL_API_KEY;
    try {
      expect(() => resolveMetaMuseApiKey("")).toThrowError(
        expect.objectContaining({
          code: "META_MUSE_API_KEY_REQUIRED",
          status: 400,
        }),
      );
      expect(resolveMetaMuseApiKey("sk-test-123")).toBe("sk-test-123");
    } finally {
      if (prev !== undefined) process.env.META_MODEL_API_KEY = prev;
    }
  });

  it("extracts chat text from Chat Completions and Responses payloads", () => {
    expect(
      extractChatText({
        choices: [{ message: { content: "Hello from Muse Spark" } }],
      }),
    ).toBe("Hello from Muse Spark");

    expect(
      extractChatText({
        output_text: "Responses API reply",
      }),
    ).toBe("Responses API reply");

    expect(
      extractChatText({
        output: [{ content: [{ type: "output_text", text: "Nested output" }] }],
      }),
    ).toBe("Nested output");
  });

  it("extracts image/video URLs and async job IDs from nested payloads", () => {
    const imgOut = extractMediaOutputs({
      data: [{ url: "https://cdn.meta.ai/out.png" }, { b64_json: "AAA=" }],
    });
    expect(imgOut.imageUrls).toEqual([
      "https://cdn.meta.ai/out.png",
      "data:image/png;base64,AAA=",
    ]);

    const vidJob = extractMediaOutputs({
      id: "job_abc123",
      status: "processing",
    });
    expect(vidJob.jobId).toBe("job_abc123");
    expect(vidJob.status).toBe("processing");
    expect(vidJob.videoUrls).toEqual([]);

    const vidDone = extractMediaOutputs({
      id: "job_abc123",
      status: "succeeded",
      output: { video_url: "https://cdn.meta.ai/clip.mp4" },
    });
    expect(vidDone.videoUrls).toEqual(["https://cdn.meta.ai/clip.mp4"]);
  });

  it("lists models and maps 401 auth errors cleanly", async () => {
    const okFetch = vi.fn(
      async () =>
        new Response(
          JSON.stringify({ data: [{ id: "muse-spark-1.3", owned_by: "meta" }] }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
    ) as unknown as typeof fetch;

    const listed = await listMetaMuseModels(
      { baseUrl: "https://api.meta.ai/v1", apiKey: "sk-key" },
      okFetch,
    );
    expect(listed.models).toEqual([{ id: "muse-spark-1.3", ownedBy: "meta", created: undefined }]);

    const authFailFetch = vi.fn(
      async () =>
        new Response(JSON.stringify({ error: { message: "Invalid API key" } }), {
          status: 401,
        }),
    ) as unknown as typeof fetch;

    await expect(
      runMetaMuseChat(
        { apiKey: "bad-key", model: "muse-spark-1.3", prompt: "Hi" },
        authFailFetch,
      ),
    ).rejects.toMatchObject({
      code: "META_MUSE_AUTH_ERROR",
      status: 401,
    });
  });

  it("submits async video job payload to /jobs endpoint", async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ id: "job_vid_1", status: "queued" }), {
          status: 200,
        }),
    ) as unknown as typeof fetch;

    const res = await runMetaMuseMedia(
      {
        apiKey: "sk-key",
        mode: "video",
        model: "muse-video",
        prompt: "Drone shot over river island",
        aspectRatio: "9:16",
        durationSeconds: 5,
      },
      fetchMock,
    );

    expect(res.endpoint).toBe("https://api.meta.ai/v1/jobs");
    expect(res.jobId).toBe("job_vid_1");
    expect(res.status).toBe("queued");
  });
});
