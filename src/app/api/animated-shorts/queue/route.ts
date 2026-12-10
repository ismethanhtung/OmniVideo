import { NextResponse } from "next/server";
import {
  cancelRenderQueue,
  enqueueRenderEpisodes,
  getRenderQueueSnapshot,
} from "@/lib/animated-shorts/queue";
import type {
  AnimatedShortAction,
  AnimatedShortRenderQuality,
} from "@/lib/animated-shorts/runner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_ACTIONS = new Set<AnimatedShortAction>([
  "voice",
  "stills",
  "render",
]);

export async function GET() {
  return NextResponse.json({
    ok: true,
    queue: getRenderQueueSnapshot(),
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      episodeIds?: string[];
      action?: AnimatedShortAction;
      quality?: AnimatedShortRenderQuality;
      voice?: string;
      speed?: number;
      remoteEndpoint?: string;
      remoteToken?: string;
    };
    const action: AnimatedShortAction =
      body.action && ALLOWED_ACTIONS.has(body.action) ? body.action : "render";

    const result = enqueueRenderEpisodes({
      episodeIds: body.episodeIds ?? [],
      action,
      quality: body.quality ?? "balanced",
      voice: body.voice,
      speed: body.speed,
      remoteEndpoint: body.remoteEndpoint,
      remoteToken: body.remoteToken,
    });

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      addedCount: result.added.length,
      queue: result.queue,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to enqueue episodes.",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const itemId = url.searchParams.get("itemId")?.trim() || undefined;
  const clearFinished = url.searchParams.get("clearFinished") === "1";
  const queue = cancelRenderQueue({ itemId, clearFinished });
  return NextResponse.json({ ok: true, queue });
}
