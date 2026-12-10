import { NextResponse } from "next/server";
import { listAnimatedShortsEpisodes } from "@/lib/animated-shorts/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const episodes = listAnimatedShortsEpisodes();
    return NextResponse.json({ ok: true, episodes });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to list episodes" },
      { status: 500 },
    );
  }
}
