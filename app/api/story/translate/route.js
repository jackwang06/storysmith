import { NextResponse } from "next/server";
import { translateStoryPackageWithQwen } from "@/lib/providers/qwen-story";

export const runtime = "nodejs";

function validateTranslationPayload(payload = {}) {
  const title = typeof payload.title === "string" ? payload.title.trim() : "";
  const outline = Array.isArray(payload.outline)
    ? payload.outline.map((item) => String(item).trim()).filter(Boolean)
    : [];
  const finalStory = Array.isArray(payload.finalStory)
    ? payload.finalStory.map((item) => String(item).trim()).filter(Boolean)
    : [];

  const errors = [];

  if (!title) {
    errors.push("Title is required.");
  }

  if (!outline.length) {
    errors.push("Outline is required.");
  }

  if (!finalStory.length) {
    errors.push("Final story is required.");
  }

  return {
    ok: errors.length === 0,
    errors,
    value: {
      title,
      outline,
      finalStory
    }
  };
}

export async function POST(request) {
  try {
    const payload = await request.json();
    const validation = validateTranslationPayload(payload);

    if (!validation.ok) {
      return NextResponse.json(
        {
          error: "Invalid translation request.",
          details: validation.errors
        },
        { status: 400 }
      );
    }

    const result = await translateStoryPackageWithQwen(validation.value);

    if (process.env.NODE_ENV !== "production") {
      console.log("[story-translation-api] response", {
        ok: result.ok,
        selectedProvider: result.selectedProvider,
        model: result.model,
        hasApiKey: result.hasApiKey,
        baseUrl: result.baseUrl,
        failureReason: result.failureReason,
        responseId: result.responseId ?? null
      });
    }

    if (!result.ok) {
      return NextResponse.json(
        {
          error: "Story translation failed.",
          failureReason: result.failureReason,
          provider: {
            selectedProvider: result.selectedProvider,
            model: result.model,
            hasApiKey: result.hasApiKey,
            baseUrl: result.baseUrl
          }
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      story: result.story,
      provider: {
        selectedProvider: result.selectedProvider,
        model: result.model,
        hasApiKey: result.hasApiKey,
        baseUrl: result.baseUrl,
        responseId: result.responseId ?? null
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Story translation failed.",
        details: error instanceof Error ? error.message : "unknown_error"
      },
      { status: 500 }
    );
  }
}
