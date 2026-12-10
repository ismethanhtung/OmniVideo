import { NextResponse } from "next/server";

import { requireWriteAccess } from "@/lib/access-control/route-guards";
import { deleteAnimatedShortStyleSkill } from "@/lib/animated-shorts/style-skills";

export const dynamic = "force-dynamic";

export async function DELETE(
  req: Request,
  context: { params: Promise<{ styleId: string }> },
) {
  const denied = requireWriteAccess(req);
  if (denied) return denied;

  const { styleId } = await context.params;
  try {
    const result = deleteAnimatedShortStyleSkill(styleId);
    if (!result) {
      return NextResponse.json(
        { ok: false, error: "Style skill not found or invalid style ID." },
        { status: 404 },
      );
    }
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to delete style skill.",
      },
      { status: 500 },
    );
  }
}
