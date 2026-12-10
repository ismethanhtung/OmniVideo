import { NextResponse } from "next/server";
import { requireWriteAccess } from "@/lib/access-control/route-guards";
import {
  deleteAnimatedShortEpisode,
  getAnimatedShortEpisode,
  updateAnimatedShortEpisode,
  type EpisodePatchPayload,
} from "@/lib/animated-shorts/repository";
import { getAnimatedShortJob } from "@/lib/animated-shorts/runner";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const episode = getAnimatedShortEpisode(id);
  if (!episode) {
    return NextResponse.json({ ok: false, error: "Episode not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, episode });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    const body = (await req.json()) as EpisodePatchPayload;
    const updated = updateAnimatedShortEpisode(id, body);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Episode not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, episode: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to update episode" },
      { status: 400 },
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = requireWriteAccess(req);
  if (denied) return denied;

  const { id } = await context.params;
  const runningJob = getAnimatedShortJob(id);
  if (runningJob && runningJob.status === "running") {
    return NextResponse.json(
      {
        ok: false,
        error: `Tập ${id} đang chạy lệnh "${runningJob.action}". Hãy bấm Stop Job trước khi xóa.`,
      },
      { status: 409 },
    );
  }

  try {
    const result = deleteAnimatedShortEpisode(id);
    if (!result) {
      return NextResponse.json(
        { ok: false, error: "Episode not found or invalid episode ID." },
        { status: 404 },
      );
    }
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to delete episode." },
      { status: 500 },
    );
  }
}
