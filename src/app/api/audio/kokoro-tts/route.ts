import { NextResponse } from "next/server";

import { applyDemoRateLimit } from "@/lib/access-control/route-guards";
import {
  generateKokoroSpeech,
  KokoroTtsError,
} from "@/lib/multilingual-audio/kokoro-tts";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const rateLimited = applyDemoRateLimit(request, "kokoro-tts");
    if (rateLimited) return rateLimited;

    const payload = await request.json();
    const result = await generateKokoroSpeech({
      text: payload.text ?? "",
      voice: payload.voice,
      speed:
        payload.speed === "" || payload.speed === null || payload.speed === undefined
          ? undefined
          : Number(payload.speed),
      gapSec:
        payload.gapSec === "" || payload.gapSec === null || payload.gapSec === undefined
          ? undefined
          : Number(payload.gapSec),
    });

    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    if (error instanceof KokoroTtsError) {
      return NextResponse.json(
        {
          ok: false,
          errorCode: error.code,
          error: error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        errorCode: "KOKORO_TTS_API_FAILED",
        error:
          error instanceof Error
            ? error.message
            : "Kokoro TTS API failed.",
      },
      { status: 500 },
    );
  }
}
