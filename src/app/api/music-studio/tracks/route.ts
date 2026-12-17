import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { NextResponse } from "next/server";
import {
  getMusicDirectory,
  isValidMusicFileName,
  listMusicTracks,
  MUSIC_STUDIO_PRESETS,
} from "@/lib/music-studio/presets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const execFileAsync = promisify(execFile);

function resolvePythonBinary(): string {
  const dir = process.env.OMNIVIDEO_VENV_DIR || [".", "venv"].join("");
  const venvPy = [process.cwd(), dir, "bin", "python3"].join(path.sep);
  if (fs.existsSync(venvPy)) return venvPy;
  return "python3";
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

export async function GET(request: Request) {
  const denied = requireOptionalWorkerToken(request);
  if (denied) return denied;

  return NextResponse.json({
    ok: true,
    presets: MUSIC_STUDIO_PRESETS,
    tracks: listMusicTracks(),
  });
}

export async function POST(request: Request) {
  const denied = requireOptionalWorkerToken(request);
  if (denied) return denied;

  try {
    const body = (await request.json()) as {
      presetIds?: string[];
      durationSec?: number;
      seed?: number;
      remoteEndpoint?: string;
      remoteToken?: string;
    };

    const validIds = new Set(MUSIC_STUDIO_PRESETS.map((p) => p.id));
    const requestedPresets = (body.presetIds ?? []).filter((id) =>
      validIds.has(id),
    );
    if (requestedPresets.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng chọn ít nhất 1 thể loại nhạc hợp lệ." },
        { status: 400 },
      );
    }

    const durationSec = Math.max(
      30,
      Math.min(360, Number(body.durationSec) || 180),
    );
    const baseSeed = Number.isFinite(body.seed) ? Number(body.seed) : Date.now() % 10000;
    const remoteEndpoint = body.remoteEndpoint?.trim().replace(/\/+$/u, "") || "";
    const remoteToken = body.remoteToken?.trim() || "";
    const musicDir = getMusicDirectory();
    fs.mkdirSync(musicDir, { recursive: true });

    // Offload music generation to EC2 worker and download generated MP3s back into local public/musics/
    if (remoteEndpoint) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (remoteToken) headers.Authorization = `Bearer ${remoteToken}`;

      const remoteRes = await fetch(`${remoteEndpoint}/api/music-studio/tracks`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          presetIds: requestedPresets,
          durationSec,
          seed: baseSeed,
        }),
        signal: AbortSignal.timeout(30 * 60 * 1000),
      });
      const remoteData = (await remoteRes.json().catch(() => null)) as {
        ok?: boolean;
        generated?: string[];
        error?: string;
      } | null;
      if (!remoteRes.ok || !remoteData?.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              remoteData?.error ||
              `EC2 không thể tạo nhạc (HTTP ${remoteRes.status}).`,
          },
          { status: 502 },
        );
      }

      const downloaded: string[] = [];
      for (const fileName of remoteData.generated ?? []) {
        if (!isValidMusicFileName(fileName)) continue;
        const dlRes = await fetch(
          `${remoteEndpoint}/api/music-studio/tracks/${encodeURIComponent(fileName)}`,
          {
            headers: remoteToken ? { Authorization: `Bearer ${remoteToken}` } : {},
            signal: AbortSignal.timeout(120_000),
          },
        );
        if (!dlRes.ok) continue;
        const buf = Buffer.from(await dlRes.arrayBuffer());
        fs.writeFileSync(path.join(musicDir, fileName), buf);
        downloaded.push(fileName);
      }

      return NextResponse.json({
        ok: true,
        source: "ec2",
        generated: downloaded,
        tracks: listMusicTracks(),
      });
    }

    // Local / EC2 execution
    const pyBin = resolvePythonBinary();
    const scriptPath = path.join(process.cwd(), "scripts", "generate-music-track.py");
    const generated: string[] = [];

    for (let i = 0; i < requestedPresets.length; i++) {
      const presetId = requestedPresets[i];
      const seed = baseSeed + i * 17;
      const fileName = `${presetId}_${durationSec}s_s${seed}.mp3`;
      const outPath = path.join(musicDir, fileName);
      await execFileAsync(
        pyBin,
        [
          scriptPath,
          "--preset",
          presetId,
          "--duration",
          String(durationSec),
          "--seed",
          String(seed),
          "--output",
          outPath,
        ],
        { timeout: 20 * 60 * 1000, maxBuffer: 10 * 1024 * 1024 },
      );
      if (fs.existsSync(outPath)) {
        generated.push(fileName);
      }
    }

    return NextResponse.json({
      ok: true,
      source: "local",
      generated,
      tracks: listMusicTracks(),
    });
  } catch (error) {
    const errObj = error as { stderr?: string; message?: string };
    const detail =
      (typeof errObj?.stderr === "string" && errObj.stderr.trim()) ||
      (error instanceof Error ? error.message : "Không thể tạo nhạc nền.");
    return NextResponse.json(
      {
        ok: false,
        error: detail,
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const denied = requireOptionalWorkerToken(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const fileName = url.searchParams.get("fileName")?.trim() || "";
  if (!isValidMusicFileName(fileName)) {
    return NextResponse.json({ ok: false, error: "Tên file không hợp lệ." }, { status: 400 });
  }
  const fullPath = path.join(getMusicDirectory(), fileName);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
  return NextResponse.json({ ok: true, tracks: listMusicTracks() });
}
