import { NextResponse } from "next/server";

import { applyDemoRateLimit } from "@/lib/access-control/route-guards";
import {
  listMetaMuseModels,
  MetaMuseError,
  pollMetaMuseJob,
  runMetaMuseChat,
  runMetaMuseMedia,
} from "@/lib/ai-providers/meta-muse";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const rateLimited = applyDemoRateLimit(request, "meta-muse");
    if (rateLimited) return rateLimited;

    const payload = (await request.json()) as Record<string, unknown>;
    const action = String(payload.action || "").trim();
    const baseUrl = typeof payload.baseUrl === "string" ? payload.baseUrl : undefined;
    const apiKey = typeof payload.apiKey === "string" ? payload.apiKey : undefined;

    if (action === "models") {
      const data = await listMetaMuseModels({ baseUrl, apiKey });
      return NextResponse.json({ ok: true, data });
    }

    if (action === "chat") {
      const data = await runMetaMuseChat({
        baseUrl,
        apiKey,
        model: typeof payload.model === "string" ? payload.model : "muse-spark-1.3",
        endpointMode:
          payload.endpointMode === "responses" ? "responses" : "chat_completions",
        systemPrompt:
          typeof payload.systemPrompt === "string" ? payload.systemPrompt : undefined,
        prompt: typeof payload.prompt === "string" ? payload.prompt : "",
        imageUrl: typeof payload.imageUrl === "string" ? payload.imageUrl : undefined,
        temperature:
          payload.temperature !== undefined && payload.temperature !== ""
            ? Number(payload.temperature)
            : undefined,
        maxTokens:
          payload.maxTokens !== undefined && payload.maxTokens !== ""
            ? Number(payload.maxTokens)
            : undefined,
      });
      return NextResponse.json({ ok: true, data });
    }

    if (action === "image" || action === "video") {
      const data = await runMetaMuseMedia({
        baseUrl,
        apiKey,
        mode: action,
        model: typeof payload.model === "string" ? payload.model : "",
        prompt: typeof payload.prompt === "string" ? payload.prompt : "",
        endpointPath:
          typeof payload.endpointPath === "string" ? payload.endpointPath : undefined,
        aspectRatio:
          typeof payload.aspectRatio === "string" ? payload.aspectRatio : undefined,
        durationSeconds:
          payload.durationSeconds !== undefined && payload.durationSeconds !== ""
            ? Number(payload.durationSeconds)
            : undefined,
        referenceImageUrl:
          typeof payload.referenceImageUrl === "string"
            ? payload.referenceImageUrl
            : undefined,
      });
      return NextResponse.json({ ok: true, data });
    }

    if (action === "poll") {
      const data = await pollMetaMuseJob({
        baseUrl,
        apiKey,
        jobId: typeof payload.jobId === "string" ? payload.jobId : "",
        statusPath:
          typeof payload.statusPath === "string" ? payload.statusPath : undefined,
      });
      return NextResponse.json({ ok: true, data });
    }

    return NextResponse.json(
      {
        ok: false,
        errorCode: "META_MUSE_INVALID_ACTION",
        error: "Action không hợp lệ. Hỗ trợ: models, chat, image, video, poll.",
      },
      { status: 400 },
    );
  } catch (error) {
    if (error instanceof MetaMuseError) {
      return NextResponse.json(
        {
          ok: false,
          errorCode: error.code,
          error: error.message,
          detail: error.detail,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        errorCode: "META_MUSE_API_FAILED",
        error: error instanceof Error ? error.message : "Meta Muse API request failed.",
      },
      { status: 500 },
    );
  }
}
