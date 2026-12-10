import { NextResponse } from "next/server";
import {
  getAnimatedShortJob,
  startAnimatedShortJob,
  stopAnimatedShortJob,
  type AnimatedShortAction,
  type RunActionOptions,
} from "@/lib/animated-shorts/runner";

export const dynamic = "force-dynamic";

const ALLOWED_ACTIONS = new Set<AnimatedShortAction>([
  "voice",
  "sound",
  "stills",
  "render",
]);

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  return NextResponse.json({
    ok: true,
    job: getAnimatedShortJob(id),
  });
}

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    const body = (await req.json()) as {
      action?: AnimatedShortAction;
      options?: RunActionOptions;
    };
    if (!body.action || !ALLOWED_ACTIONS.has(body.action)) {
      return NextResponse.json(
        { ok: false, error: "Invalid action. Use voice, sound, stills, or render." },
        { status: 400 },
      );
    }
    const result = startAnimatedShortJob(id, body.action, body.options);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: 409 },
      );
    }
    return NextResponse.json({ ok: true, job: result.job });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to start job",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const result = stopAnimatedShortJob(id);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 404 },
    );
  }
  return NextResponse.json({ ok: true, job: result.job });
}
