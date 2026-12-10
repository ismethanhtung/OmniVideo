import fs from "node:fs";
import { NextResponse } from "next/server";

import { resolveStyleSkillAssetPath } from "@/lib/animated-shorts/style-skills";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ styleId: string; assetFile: string }> },
) {
  const { styleId, assetFile } = await context.params;
  const resolved = resolveStyleSkillAssetPath(styleId, assetFile);
  if (!resolved) {
    return NextResponse.json(
      { ok: false, error: "Style skill asset not found." },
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
