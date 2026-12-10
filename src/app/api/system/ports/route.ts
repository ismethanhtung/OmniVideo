import { NextResponse } from "next/server";
import { killProcessByPid, listListeningPorts } from "@/lib/system/ports";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const ports = await listListeningPorts();
    return NextResponse.json({
      ok: true,
      currentPid: process.pid,
      ports,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to list ports",
      },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      pid?: number;
      signal?: "SIGTERM" | "SIGKILL";
    };
    const pid = Number(body.pid);
    const signal = body.signal === "SIGKILL" ? "SIGKILL" : "SIGTERM";

    const result = killProcessByPid(pid, signal);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: 400 },
      );
    }

    const ports = await listListeningPorts();
    return NextResponse.json({
      ok: true,
      killedPid: pid,
      signal,
      ports,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to kill process",
      },
      { status: 400 },
    );
  }
}
