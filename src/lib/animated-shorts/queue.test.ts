import { beforeEach, describe, expect, it } from "vitest";
import {
  cancelRenderQueue,
  enqueueRenderEpisodes,
  getRenderQueueSnapshot,
  resetRenderQueueForTests,
  type QueueJobDeps,
} from "./queue";
import type { AnimatedShortJobState } from "./runner";

function createFakeDeps(outcomes: Record<string, "success" | "error">) {
  const jobs = new Map<string, AnimatedShortJobState>();
  const startOrder: string[] = [];

  const deps: QueueJobDeps = {
    startJob: (epId, action) => {
      startOrder.push(epId);
      const state: AnimatedShortJobState = {
        episodeId: epId,
        action,
        status: "running",
        startedAt: new Date().toISOString(),
        finishedAt: null,
        durationMs: 0,
        progress: null,
        logs: [],
        error: null,
      };
      jobs.set(epId, state);

      setTimeout(() => {
        const cur = jobs.get(epId);
        if (!cur || cur.status !== "running") return;
        const outcome = outcomes[epId] ?? "success";
        cur.status = outcome;
        cur.finishedAt = new Date().toISOString();
        cur.error = outcome === "error" ? `Simulated failure on ${epId}` : null;
      }, 25);

      return { ok: true, job: { ...state } };
    },
    getJob: (epId) => {
      const cur = jobs.get(epId);
      return cur ? { ...cur } : null;
    },
    stopJob: (epId) => {
      const cur = jobs.get(epId);
      if (!cur || cur.status !== "running") {
        return { ok: false, error: "Not running" };
      }
      cur.status = "stopped";
      cur.finishedAt = new Date().toISOString();
      cur.error = "Stopped by user";
      return { ok: true, job: { ...cur } };
    },
  };

  return { deps, startOrder };
}

async function waitUntilQueueIdle(timeoutMs = 2000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (!getRenderQueueSnapshot().running) return;
    await new Promise((r) => setTimeout(r, 15));
  }
}

describe("animated-shorts continuous batch render queue", () => {
  beforeEach(() => {
    resetRenderQueueForTests(10);
  });

  it("processes multiple episodes strictly sequentially and continues when one episode fails", async () => {
    const { deps, startOrder } = createFakeDeps({
      ep46: "success",
      ep47: "error",
      ep48: "success",
    });

    const res = enqueueRenderEpisodes(
      {
        episodeIds: ["ep46", "ep47", "ep48"],
        action: "render",
        quality: "final",
        remoteEndpoint: "http://16.163.29.17:8787",
      },
      deps,
    );
    expect(res.ok).toBe(true);
    await waitUntilQueueIdle();

    expect(startOrder).toEqual(["ep46", "ep47", "ep48"]);
    const snap = getRenderQueueSnapshot();
    expect(snap.running).toBe(false);
    expect(snap.counts.success).toBe(2);
    expect(snap.counts.error).toBe(1);
    expect(snap.items[1]?.error).toContain("ep47");
  });

  it("rejects empty or invalid episode lists cleanly", () => {
    const { deps } = createFakeDeps({});
    const res = enqueueRenderEpisodes({ episodeIds: ["", "../bad"] }, deps);
    expect(res.ok).toBe(false);
  });

  it("deduplicates already-queued episodes and supports cancelling the entire queue", async () => {
    const { deps } = createFakeDeps({ ep50: "success", ep51: "success" });
    const first = enqueueRenderEpisodes({ episodeIds: ["ep50", "ep51"] }, deps);
    expect(first.ok).toBe(true);
    if (first.ok) {
      expect(first.added[0]?.quality).toBe("balanced");
    }
    const dup = enqueueRenderEpisodes({ episodeIds: ["ep50", "ep51"] }, deps);
    expect(dup.ok).toBe(true);
    if (dup.ok) {
      expect(dup.added.length).toBe(0);
    }

    const cancelled = cancelRenderQueue(undefined, deps);
    expect(cancelled.running).toBe(false);
    expect(cancelled.counts.stopped).toBe(2);
  });
});
