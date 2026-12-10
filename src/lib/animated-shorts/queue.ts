import { randomUUID } from "node:crypto";
import { isValidEpisodeId } from "./repository";
import {
  getAnimatedShortJob,
  startAnimatedShortJob,
  stopAnimatedShortJob,
  type AnimatedShortAction,
  type AnimatedShortJobState,
  type AnimatedShortRenderQuality,
  type RunActionOptions,
} from "./runner";

export type RenderQueueItemStatus =
  | "queued"
  | "running"
  | "success"
  | "error"
  | "stopped";

export type RenderQueueItem = {
  id: string;
  episodeId: string;
  action: AnimatedShortAction;
  quality: AnimatedShortRenderQuality;
  voice?: string;
  speed?: number;
  remoteEndpoint?: string;
  remoteToken?: string;
  status: RenderQueueItemStatus;
  enqueuedAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  durationMs: number;
  error: string | null;
};

export type RenderQueueSnapshot = {
  running: boolean;
  activeItemId: string | null;
  activeEpisodeId: string | null;
  items: RenderQueueItem[];
  counts: {
    queued: number;
    running: number;
    success: number;
    error: number;
    stopped: number;
  };
};

type QueueRuntimeStore = {
  items: RenderQueueItem[];
  pumping: boolean;
  cancelled: boolean;
  activeItemId: string | null;
  pollIntervalMs: number;
};

export type QueueJobDeps = {
  startJob: typeof startAnimatedShortJob;
  getJob: typeof getAnimatedShortJob;
  stopJob: typeof stopAnimatedShortJob;
};

const defaultDeps: QueueJobDeps = {
  startJob: startAnimatedShortJob,
  getJob: getAnimatedShortJob,
  stopJob: stopAnimatedShortJob,
};

function getStore(): QueueRuntimeStore {
  const g = globalThis as typeof globalThis & {
    __omnivideoAnimatedShortQueue?: QueueRuntimeStore;
  };
  if (!g.__omnivideoAnimatedShortQueue) {
    g.__omnivideoAnimatedShortQueue = {
      items: [],
      pumping: false,
      cancelled: false,
      activeItemId: null,
      pollIntervalMs: 1200,
    };
  }
  return g.__omnivideoAnimatedShortQueue;
}

export function resetRenderQueueForTests(pollIntervalMs = 20) {
  const store = getStore();
  store.items = [];
  store.pumping = false;
  store.cancelled = false;
  store.activeItemId = null;
  store.pollIntervalMs = pollIntervalMs;
}

export function getRenderQueueSnapshot(): RenderQueueSnapshot {
  const store = getStore();
  const activeItem = store.activeItemId
    ? store.items.find((i) => i.id === store.activeItemId) ?? null
    : null;
  const counts = {
    queued: 0,
    running: 0,
    success: 0,
    error: 0,
    stopped: 0,
  };
  for (const item of store.items) {
    counts[item.status] += 1;
  }
  return {
    running: store.pumping,
    activeItemId: store.activeItemId,
    activeEpisodeId: activeItem?.episodeId ?? null,
    items: store.items.map((item) => ({
      ...item,
      remoteToken: undefined,
    })),
    counts,
  };
}

async function waitForEpisodeJobToFinish(
  epId: string,
  pollIntervalMs: number,
  deps: QueueJobDeps,
): Promise<AnimatedShortJobState | null> {
  while (true) {
    const job = deps.getJob(epId);
    if (!job || job.status !== "running") {
      return job;
    }
    await new Promise((r) => setTimeout(r, pollIntervalMs));
  }
}

async function pumpQueue(deps: QueueJobDeps = defaultDeps, baseDir = process.cwd()) {
  const store = getStore();
  if (store.pumping) return;
  store.pumping = true;
  store.cancelled = false;

  try {
    while (!store.cancelled) {
      const next = store.items.find((item) => item.status === "queued");
      if (!next) break;

      const startedAtMs = Date.now();
      store.activeItemId = next.id;
      next.status = "running";
      next.startedAt = new Date(startedAtMs).toISOString();
      next.error = null;

      const options: RunActionOptions = {
        quality: next.quality,
        voice: next.voice,
        speed: next.speed,
        remoteEndpoint: next.remoteEndpoint,
        remoteToken: next.remoteToken,
      };

      const started = deps.startJob(next.episodeId, next.action, options, baseDir);
      if (!started.ok) {
        next.status = "error";
        next.error = started.error;
        next.finishedAt = new Date().toISOString();
        next.durationMs = Math.max(0, Date.now() - startedAtMs);
        store.activeItemId = null;
        continue;
      }

      const finalJob = await waitForEpisodeJobToFinish(
        next.episodeId,
        store.pollIntervalMs,
        deps,
      );

      next.finishedAt = new Date().toISOString();
      next.durationMs = Math.max(0, Date.now() - startedAtMs);

      if (store.cancelled || finalJob?.status === "stopped") {
        next.status = "stopped";
        next.error = finalJob?.error ?? "Stopped by user";
        store.activeItemId = null;
        break;
      }

      if (finalJob?.status === "success") {
        next.status = "success";
        next.error = null;
      } else {
        next.status = "error";
        next.error = finalJob?.error ?? "Render job failed.";
      }
      store.activeItemId = null;
    }
  } finally {
    store.activeItemId = null;
    store.pumping = false;
  }
}

export function enqueueRenderEpisodes(
  input: {
    episodeIds: string[];
    action?: AnimatedShortAction;
    quality?: AnimatedShortRenderQuality;
    voice?: string;
    speed?: number;
    remoteEndpoint?: string;
    remoteToken?: string;
  },
  deps: QueueJobDeps = defaultDeps,
  baseDir = process.cwd(),
): { ok: true; added: RenderQueueItem[]; queue: RenderQueueSnapshot } | { ok: false; error: string } {
  const rawIds = Array.isArray(input.episodeIds) ? input.episodeIds : [];
  const uniqueValidIds = Array.from(
    new Set(
      rawIds
        .map((id) => (typeof id === "string" ? id.trim() : ""))
        .filter((id) => id && isValidEpisodeId(id)),
    ),
  );

  if (uniqueValidIds.length === 0) {
    return { ok: false, error: "Vui lòng chọn ít nhất 1 tập hợp lệ để thêm vào hàng đợi." };
  }

  const store = getStore();
  const action: AnimatedShortAction = input.action ?? "render";
  const quality: AnimatedShortRenderQuality = input.quality ?? "balanced";
  const now = new Date().toISOString();
  const added: RenderQueueItem[] = [];

  for (const epId of uniqueValidIds) {
    const alreadyPending = store.items.some(
      (i) =>
        i.episodeId === epId &&
        i.action === action &&
        (i.status === "queued" || i.status === "running"),
    );
    if (alreadyPending) continue;

    const item: RenderQueueItem = {
      id: randomUUID(),
      episodeId: epId,
      action,
      quality,
      voice: input.voice,
      speed: input.speed,
      remoteEndpoint: input.remoteEndpoint?.trim() || undefined,
      remoteToken: input.remoteToken?.trim() || undefined,
      status: "queued",
      enqueuedAt: now,
      startedAt: null,
      finishedAt: null,
      durationMs: 0,
      error: null,
    };
    store.items.push(item);
    added.push({ ...item, remoteToken: undefined });
  }

  // Keep queue history clean (max 40 recent items)
  if (store.items.length > 40) {
    store.items = store.items.slice(store.items.length - 40);
  }

  void pumpQueue(deps, baseDir);
  return { ok: true, added, queue: getRenderQueueSnapshot() };
}

export function cancelRenderQueue(
  options?: { itemId?: string; clearFinished?: boolean },
  deps: QueueJobDeps = defaultDeps,
): RenderQueueSnapshot {
  const store = getStore();

  if (options?.clearFinished) {
    store.items = store.items.filter(
      (i) => i.status === "queued" || i.status === "running",
    );
    return getRenderQueueSnapshot();
  }

  if (options?.itemId) {
    const target = store.items.find((i) => i.id === options.itemId);
    if (target) {
      if (target.status === "running") {
        deps.stopJob(target.episodeId);
        target.status = "stopped";
        target.finishedAt = new Date().toISOString();
        target.error = "Stopped by user";
      } else {
        store.items = store.items.filter((i) => i.id !== options.itemId);
      }
    }
    return getRenderQueueSnapshot();
  }

  // Stop entire queue
  store.cancelled = true;
  const now = new Date().toISOString();
  for (const item of store.items) {
    if (item.status === "running") {
      deps.stopJob(item.episodeId);
      item.status = "stopped";
      item.finishedAt = now;
      item.error = "Stopped by user";
    } else if (item.status === "queued") {
      item.status = "stopped";
      item.finishedAt = now;
      item.error = "Cancelled in queue";
    }
  }
  store.activeItemId = null;
  store.pumping = false;
  return getRenderQueueSnapshot();
}
