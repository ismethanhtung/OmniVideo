import { NextResponse } from "next/server";

import { listAnimatedShortStyleSkills } from "@/lib/animated-shorts/style-skills";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const styles = listAnimatedShortStyleSkills();
    return NextResponse.json({ ok: true, styles });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load style skills.",
      },
      { status: 500 },
    );
  }
}
