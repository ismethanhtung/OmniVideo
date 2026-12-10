import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/access-control/route-guards", () => ({
  applyDemoRateLimit: vi.fn(() => null),
}));

vi.mock("@/lib/ai-providers/meta-muse", async () => {
  const actual = await vi.importActual<
    typeof import("@/lib/ai-providers/meta-muse")
  >("@/lib/ai-providers/meta-muse");
  return {
    ...actual,
    listMetaMuseModels: vi.fn(),
    runMetaMuseChat: vi.fn(),
  };
});

import { POST } from "./route";
import { listMetaMuseModels, runMetaMuseChat } from "@/lib/ai-providers/meta-muse";

describe("POST /api/ai-providers/meta-muse", () => {
  it("handles models action", async () => {
    vi.mocked(listMetaMuseModels).mockResolvedValueOnce({
      models: [{ id: "muse-spark-1.3" }],
      latencyMs: 120,
      raw: {},
    });

    const req = new Request("http://localhost:3000/api/ai-providers/meta-muse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "models", apiKey: "sk-test" }),
    });

    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.models[0].id).toBe("muse-spark-1.3");
  });

  it("handles chat action", async () => {
    vi.mocked(runMetaMuseChat).mockResolvedValueOnce({
      endpoint: "https://api.meta.ai/v1/chat/completions",
      model: "muse-spark-1.3",
      text: "Hello!",
      latencyMs: 300,
      raw: {},
    });

    const req = new Request("http://localhost:3000/api/ai-providers/meta-muse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "chat",
        apiKey: "sk-test",
        model: "muse-spark-1.3",
        prompt: "Say hello",
      }),
    });

    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.data.text).toBe("Hello!");
  });

  it("rejects unknown action with 400", async () => {
    const req = new Request("http://localhost:3000/api/ai-providers/meta-muse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "unknown" }),
    });

    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(400);
    expect(body.errorCode).toBe("META_MUSE_INVALID_ACTION");
  });
});
