import { NextResponse } from "next/server";
import { buildHybridStoryResult } from "@/lib/story-service";
import { validateStoryRequest } from "@/schemas/story";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const payload = await request.json();
    const validation = validateStoryRequest(payload);

    if (!validation.ok) {
      return NextResponse.json(
        {
          error: "Invalid story request.",
          details: validation.errors
        },
        { status: 400 }
      );
    }

    const result = await buildHybridStoryResult(validation.value);

    if (process.env.NODE_ENV !== "production") {
      console.log("[story-api] response", {
        selectedProvider: result.provider?.selectedProvider,
        effectiveProvider: result.provider?.effectiveProvider,
        model: result.provider?.model,
        promptMode: result.provider?.promptMode,
        hasApiKey: result.provider?.hasApiKey,
        baseUrl: result.provider?.baseUrl,
        attemptedRemoteRequest: result.provider?.attemptedRemoteRequest,
        remoteRequestSucceeded: result.provider?.remoteRequestSucceeded,
        usedFallback: result.provider?.usedFallback,
        failureReason: result.provider?.failureReason,
        errorStatus: result.provider?.errorStatus,
        errorCode: result.provider?.errorCode,
        errorType: result.provider?.errorType,
        errorName: result.provider?.errorName
      });
    }

    return NextResponse.json({
      ...result,
      errorStatus: result.provider?.errorStatus ?? null,
      errorCode: result.provider?.errorCode ?? null,
      errorType: result.provider?.errorType ?? null,
      errorName: result.provider?.errorName ?? null,
      debug: result.provider
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Story generation failed.",
        details: error instanceof Error ? error.message : "unknown_error"
      },
      { status: 500 }
    );
  }
}
