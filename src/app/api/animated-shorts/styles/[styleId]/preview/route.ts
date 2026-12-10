import fs from "node:fs";
import { NextResponse } from "next/server";

import { resolveStyleSkillPreviewPath } from "@/lib/animated-shorts/style-skills";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ styleId: string }> },
) {
  const { styleId } = await context.params;
  const resolved = resolveStyleSkillPreviewPath(styleId);
  if (!resolved) {
    return NextResponse.json(
      { ok: false, error: "Style skill preview not found." },
      { status: 404 },
    );
  }

  const buffer = fs.readFileSync(resolved.filePath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": resolved.contentType,
      "Cache-Control": "public, max-age=300",
    },
  });
}
