import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import { generateZeroTtsSpeech } from "./zerotts";

afterEach(() => vi.unstubAllGlobals());

it("serializes daemon requests, releases temporary audio and recovers after errors", async () => {
  const calls: string[] = [];
  const outputs: string[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    if (url.endsWith("/health")) {
      calls.push("health");
      return Response.json({ ok: true, loaded: true });
    }
    const job = JSON.parse(String(init.body));
    outputs.push(job.output);
    calls.push(job.text);
    expect(job.cfgScale).toBe(1);
    expect(job.seed).toBe(42);
    await new Promise(resolve => setTimeout(resolve, 25));
    calls.push("end");
    if (job.text === "first") return Response.json({ error: "failed" }, { status: 500 });
    return Response.json({ ok: true, data: { text: job.text } });
  });
  const [first, second] = await Promise.allSettled([
    generateZeroTtsSpeech({ text: "first" }), generateZeroTtsSpeech({ text: "second" }),
  ]);
  expect(first.status).toBe("rejected");
  expect(second).toEqual({ status: "fulfilled", value: { text: "second" } });
  expect(calls).toEqual(["health", "first", "end", "health", "second", "end"]);
  for (const out of outputs) expect(existsSync(path.dirname(out))).toBe(false);
});
