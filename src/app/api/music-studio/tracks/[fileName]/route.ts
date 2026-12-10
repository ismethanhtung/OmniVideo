import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  getMusicDirectory,
  isValidMusicFileName,
} from "@/lib/music-studio/presets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function resolveContentType(ext: string): string {
  if (ext === ".mp3") return "audio/mpeg";
  if (ext === ".wav") return "audio/wav";
  if (ext === ".m4a") return "audio/mp4";
  return "audio/ogg";
}

function parseByteRange(
  rangeHeader: string,
  totalSize: number,
): { start: number; end: number } | "invalid" {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match || totalSize <= 0) return "invalid";

  const [, rawStart, rawEnd] = match;
  if (!rawStart && !rawEnd) return "invalid";

  let start: number;
  let end: number;

  if (!rawStart) {
    // Suffix byte range: bytes=-500
    const suffixLength = Number.parseInt(rawEnd, 10);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) return "invalid";
    start = Math.max(0, totalSize - suffixLength);
    end = totalSize - 1;
  } else {
    start = Number.parseInt(rawStart, 10);
    end = rawEnd ? Number.parseInt(rawEnd, 10) : totalSize - 1;
    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      start >= totalSize ||
      end < start
    ) {
      return "invalid";
    }
    end = Math.min(end, totalSize - 1);
  }

  return { start, end };
}

function readByteSlice(fullPath: string, start: number, end: number): Buffer {
  const length = end - start + 1;
  const buf = Buffer.allocUnsafe(length);
  const fd = fs.openSync(fullPath, "r");
  try {
    let offset = 0;
    while (offset < length) {
      const bytesRead = fs.readSync(
        fd,
        buf,
        offset,
        length - offset,
        start + offset,
      );
      if (bytesRead <= 0) break;
      offset += bytesRead;
    }
    return offset === length ? buf : buf.subarray(0, offset);
  } finally {
    fs.closeSync(fd);
  }
}

export async function GET(
  req: Request,
  context: { params: Promise<{ fileName: string }> },
) {
  const { fileName } = await context.params;
  const decoded = decodeURIComponent(fileName);
  if (!isValidMusicFileName(decoded)) {
    return NextResponse.json({ ok: false, error: "Invalid file name." }, { status: 400 });
  }

  const fullPath = path.join(getMusicDirectory(), decoded);
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    return NextResponse.json({ ok: false, error: "Track not found." }, { status: 404 });
  }

  const stat = fs.statSync(fullPath);
  const totalSize = stat.size;
  const url = new URL(req.url);
  const download = url.searchParams.get("download") === "1";
  const contentType = resolveContentType(path.extname(decoded).toLowerCase());
  const rangeHeader = req.headers.get("range");

  const baseHeaders: Record<string, string> = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    ...(download
      ? { "Content-Disposition": `attachment; filename="${decoded}"` }
      : {}),
  };

  if (rangeHeader) {
    const parsed = parseByteRange(rangeHeader, totalSize);
    if (parsed === "invalid") {
      return new NextResponse(null, {
        status: 416,
        headers: {
          ...baseHeaders,
          "Content-Range": `bytes */${totalSize}`,
        },
      });
    }

    const { start, end } = parsed;
    const chunk = readByteSlice(fullPath, start, end);
    return new NextResponse(new Uint8Array(chunk), {
      status: 206,
      headers: {
        ...baseHeaders,
        "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        "Content-Length": String(chunk.byteLength),
      },
    });
  }

  const buf = fs.readFileSync(fullPath);
  return new NextResponse(new Uint8Array(buf), {
    status: 200,
    headers: {
      ...baseHeaders,
      "Content-Length": String(totalSize),
    },
  });
}
