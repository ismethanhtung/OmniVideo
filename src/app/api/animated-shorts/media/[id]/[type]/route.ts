import fs from "node:fs";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import {
  resolveAnimatedShortMediaPath,
  resolveAnimatedShortPreviewSheetPath,
  resolveAnimatedShortStillPath,
  resolveAnimatedShortThumbnailPath,
  type AnimatedShortMediaType,
} from "@/lib/animated-shorts/repository";

export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set<AnimatedShortMediaType>([
  "video",
  "voice",
  "mix",
  "bed",
]);

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string; type: string }> },
) {
  const { id, type } = await context.params;

  if (type === "thumbnail") {
    const url = new URL(req.url);
    const file = url.searchParams.get("file")?.trim() || "";
    const download = url.searchParams.get("download") === "1";
    const resolvedThumb = resolveAnimatedShortThumbnailPath(id, file);
    if (!resolvedThumb) {
      return NextResponse.json({ ok: false, error: "Thumbnail not found" }, { status: 404 });
    }
    const buf = fs.readFileSync(resolvedThumb.filePath);
    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: {
        "Content-Type": resolvedThumb.contentType,
        "Cache-Control": "no-store",
        ...(download
          ? { "Content-Disposition": `attachment; filename="${id}_${file}"` }
          : {}),
      },
    });
  }

  if (type === "still") {
    const url = new URL(req.url);
    const sheetParam = url.searchParams.get("sheet");
    if (sheetParam !== null) {
      const sheetIdx = Number.parseInt(sheetParam || "", 10);
      const sheetPath = resolveAnimatedShortPreviewSheetPath(id, sheetIdx);
      if (!sheetPath) {
        return NextResponse.json({ ok: false, error: "Preview sheet not found" }, { status: 404 });
      }
      const buf = fs.readFileSync(sheetPath);
      return new NextResponse(buf, {
        status: 200,
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "no-store",
        },
      });
    }

    const shotId = Number.parseInt(url.searchParams.get("shot") || "", 10);
    const stillPath = resolveAnimatedShortStillPath(id, shotId);
    if (!stillPath) {
      return NextResponse.json({ ok: false, error: "Still not found" }, { status: 404 });
    }
    const buf = fs.readFileSync(stillPath);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });
  }

  if (!ALLOWED_TYPES.has(type as AnimatedShortMediaType)) {
    return NextResponse.json({ ok: false, error: "Invalid media type" }, { status: 400 });
  }

  const resolved = resolveAnimatedShortMediaPath(
    id,
    type as AnimatedShortMediaType,
  );
  if (!resolved) {
    return NextResponse.json({ ok: false, error: "Media not found" }, { status: 404 });
  }

  const stat = fs.statSync(resolved.filePath);
  const fileSize = stat.size;
  const range = req.headers.get("range");

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = Number.parseInt(parts[0] || "0", 10);
    const end = parts[1] ? Number.parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(resolved.filePath, { start, end });
    return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(chunkSize),
        "Content-Type": resolved.contentType,
      },
    });
  }

  const stream = fs.createReadStream(resolved.filePath);
  return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
    status: 200,
    headers: {
      "Content-Length": String(fileSize),
      "Accept-Ranges": "bytes",
      "Content-Type": resolved.contentType,
    },
  });
}
