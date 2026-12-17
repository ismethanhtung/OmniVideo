import { afterEach, describe, expect, it, vi } from "vitest";
import { DELETE, GET, POST } from "./route";

const url = "http://localhost:3000/api/audio/vieneu";
const headers = {
  host: "localhost:3000", origin: "http://localhost:3000", "x-vieneu": "lab",
  "x-job": "11111111-1111-4111-8111-111111111111", "content-length": "1000",
};
function post(fields: Record<string, string>, extra = {}) {
  const body = new FormData();
  const args = { mode: "turbo", threads: "2", speed: "1.2", text: "Xin chào", ...fields };
  for (const [k,v] of Object.entries(args)) body.set(k,v);
  return POST(new Request(url, { method: "POST", headers: { ...headers, ...extra }, body }));
}

describe("VieNeu local lab", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("blocks foreign origins, nonlocal hosts, demo users and oversized requests", async () => {
    expect((await post({}, { origin: "https://example.com" })).status).toBe(403);
    expect((await post({}, { "x-forwarded-for": "192.168.1.5" })).status).toBe(403);
    expect((await post({}, { host: "example.com" })).status).toBe(403);
    expect((await post({}, { "content-length": "99999999" })).status).toBe(413);
    vi.stubEnv("OMNIVIDEO_APP_MODE", "public-demo");
    vi.stubEnv("OMNIVIDEO_OWNER_TOKEN", "test-only");
    expect((await GET(new Request(url, { headers }))).status).toBe(403);
  });
  it("lists metadata without returning audio or embeddings", async () => {
    vi.stubEnv("OMNIVIDEO_APP_MODE", "owner");
    const response = await GET(new Request(url, { headers }));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const voices = await response.json();
    expect(Array.isArray(voices)).toBe(true);
    const allowedKeys = new Set([
      "id", "mode", "name", "clean", "offset", "length",
      "refDuration", "sourceDuration", "hybridFullEmb", "lufs20", "hasPreview", "createdAt",
    ]);
    for (const voice of voices) {
      for (const k of Object.keys(voice)) expect(allowedKeys.has(k)).toBe(true);
      expect(voice).not.toHaveProperty("audio");
      expect(voice).not.toHaveProperty("speaker_emb");
      expect(voice).not.toHaveProperty("codes");
    }
  });
  it.each([
    { clean:"true" }, { mode:"zero", compare:"true" },
    { action:"enroll", text:"", name:"Test", mode:"zero" },
    { action:"enroll", text:"", name:"" }, { action:"enroll", name:"Test" },
    { length:"2.9" }, { length:"8.1" }, { length:"NaN" }, { action:"invalid" },
    { mode:"shell" }, { threads:"5" }, { mode:"nano" }, { preset:"bad" }, { text:"a".repeat(3001) },
    { temperature:"1.5" }, { top_k:"2" }, { repetition_penalty:"0.8" },
    { speed:"Infinity" }, { offset:"-1" }, { saved:"../" }, { mode:"zero", name:"x" },
  ])("rejects invalid job %o", async fields => {
    expect((await post(fields)).status).toBe(400);
  });
  it("rejects absent references and traversal on delete", async () => {
    expect(await (await post({ action:"enroll", text:"", name:"Test" })).json()).toEqual({ error:"REFERENCE" });
    expect(await (await post({})).json()).toEqual({ error: "REFERENCE" });
    expect((await DELETE(new Request(url + "?voice=../", { headers, method:"DELETE" }))).status).toBe(404);
  });
});
