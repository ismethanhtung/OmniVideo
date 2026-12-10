import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  getAnimatedShortsRoot,
  isValidEpisodeId,
} from "@/lib/animated-shorts/repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type SyncFileEntry = {
  /** Path relative to `animated-shorts/`, e.g. `episodes/ep52/shots.json`, `src/ep52/Episode.tsx`, `src/Root.tsx`, `public/ep52/voice.wav` */
  relPath: string;
  contentBase64: string;
};

function isAllowedSyncPath(epId: string, relPath: string): boolean {
  const normalized = relPath.replace(/\\/g, "/").replace(/^\/+/, "");
  if (normalized.includes("..")) return false;
  if (normalized === "src/Root.tsx") return true;
  if (normalized.startsWith(`episodes/${epId}/`)) return true;
  if (normalized.startsWith(`src/${epId}/`)) return true;
  if (normalized.startsWith(`public/${epId}/`)) return true;
  return false;
}

function readBearerToken(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/iu.exec(header);
  return match?.[1]?.trim() ?? "";
}

function requireOptionalWorkerToken(request: Request) {
  const expected = process.env.OMNIVIDEO_REMOTE_VIP_TOKEN?.trim();
  if (!expected) return null;
  if (readBearerToken(request) === expected) return null;
  return NextResponse.json(
    { ok: false, error: "Remote worker token is invalid." },
    { status: 401 },
  );
}

/**
 * GET /api/animated-shorts/episodes/[id]/sync
 * Returns a manifest of output files on this worker (voice.wav, timing.json, stills, out/*.mp4)
 * or streams a specific relative file when `?file=<relPath>` is provided.
 */
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = requireOptionalWorkerToken(req);
  if (denied) return denied;

  const { id } = await context.params;
  if (!isValidEpisodeId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid episode id." }, { status: 400 });
  }

  const root = getAnimatedShortsRoot();
  const url = new URL(req.url);
  const requestedFile = url.searchParams.get("file")?.trim();

  if (requestedFile) {
    if (!isAllowedSyncPath(id, requestedFile)) {
      return NextResponse.json({ ok: false, error: "Disallowed sync path." }, { status: 403 });
    }
    const fullPath = path.join(root, requestedFile);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      return NextResponse.json({ ok: false, error: "File not found." }, { status: 404 });
    }
    const stat = fs.statSync(fullPath);
    const stream = fs.createReadStream(fullPath);
    const webStream = new ReadableStream({
      start(controller) {
        stream.on("data", (chunk) => controller.enqueue(chunk));
        stream.on("end", () => controller.close());
        stream.on("error", (err) => controller.error(err));
      },
      cancel() {
        stream.destroy();
      },
    });
    const ext = path.extname(fullPath).toLowerCase();
    const contentType =
      ext === ".mp4"
        ? "video/mp4"
        : ext === ".wav"
          ? "audio/wav"
          : ext === ".png"
            ? "image/png"
            : ext === ".json"
              ? "application/json"
              : "application/octet-stream";

    return new NextResponse(webStream, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(stat.size),
        "Cache-Control": "no-store",
      },
    });
  }

  const collectDir = (relDir: string, filterFn: (name: string) => boolean) => {
    const absDir = path.join(root, relDir);
    if (!fs.existsSync(absDir)) return [] as Array<{ relPath: string; size: number; mtimeMs: number }>;
    return fs
      .readdirSync(absDir)
      .filter(filterFn)
      .map((name) => {
        const st = fs.statSync(path.join(absDir, name));
        return { relPath: `${relDir}/${name}`, size: st.size, mtimeMs: st.mtimeMs };
      })
      .sort((a, b) => b.mtimeMs - a.mtimeMs);
  };

  const voiceRel = `public/${id}/voice.wav`;
  const timingRel = `episodes/${id}/timing.json`;
  const voiceAbs = path.join(root, voiceRel);
  const timingAbs = path.join(root, timingRel);

  return NextResponse.json({
    ok: true,
    episodeId: id,
    voice: fs.existsSync(voiceAbs)
      ? { relPath: voiceRel, size: fs.statSync(voiceAbs).size, mtimeMs: fs.statSync(voiceAbs).mtimeMs }
      : null,
    timing: fs.existsSync(timingAbs)
      ? { relPath: timingRel, size: fs.statSync(timingAbs).size, mtimeMs: fs.statSync(timingAbs).mtimeMs }
      : null,
    videos: collectDir(`episodes/${id}/out`, (f) => f.toLowerCase().endsWith(".mp4")),
    stills: collectDir(`episodes/${id}/stills`, (f) => f.toLowerCase().endsWith(".png")),
  });
}

/**
 * POST /api/animated-shorts/episodes/[id]/sync
 * Receives latest episode files from local Mac before executing remote voice/stills/render on EC2.
 */
export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = requireOptionalWorkerToken(req);
  if (denied) return denied;

  const { id } = await context.params;
  if (!isValidEpisodeId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid episode id." }, { status: 400 });
  }

  try {
    const body = (await req.json()) as { files?: SyncFileEntry[] };
    const files = Array.isArray(body.files) ? body.files : [];
    const root = getAnimatedShortsRoot();
    const written: string[] = [];

    for (const entry of files) {
      if (!entry || typeof entry.relPath !== "string" || typeof entry.contentBase64 !== "string") {
        continue;
      }
      const rel = entry.relPath.replace(/\\/g, "/").replace(/^\/+/, "");
      if (!isAllowedSyncPath(id, rel)) {
        return NextResponse.json(
          { ok: false, error: `Disallowed sync path: ${rel}` },
          { status: 403 },
        );
      }
      const target = path.join(root, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(entry.contentBase64, "base64"));
      written.push(rel);
    }

    return NextResponse.json({ ok: true, episodeId: id, writtenCount: written.length, written });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Sync failed." },
      { status: 400 },
    );
  }
}
