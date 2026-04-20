import OpenAI from "openai";
import {
  buildModelStoryInput,
  buildModelStoryInstructions,
  buildStoryTranslationInput,
  buildStoryTranslationInstructions
} from "@/prompts/story-generation";

const DEFAULT_PROVIDER = "qwen";
const DEFAULT_MODEL = "qwen3.6-plus";
const DEFAULT_BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1";

let cachedClient;
let cachedClientKey;
let cachedClientBaseUrl;

function isDevEnvironment() {
  return process.env.NODE_ENV !== "production";
}

function truncateText(value, maxLength = 200) {
  if (typeof value !== "string") {
    return value;
  }

  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength)}...`;
}

function summarizeFailure(error) {
  const fallbackMessage = error instanceof Error ? error.message : "qwen_request_failed";
  const responseData = error?.response?.data;

  return {
    message: fallbackMessage,
    status: error?.status ?? error?.response?.status ?? null,
    code: error?.code ?? null,
    type: error?.type ?? null,
    name: error?.name ?? null,
    responseData: responseData ?? null
  };
}

function logQwenDebug(event, payload) {
  if (!isDevEnvironment()) {
    return;
  }

  console.log(`[qwen-provider] ${event}`, payload);
}

function buildEmptyResponseSummary(completion) {
  return {
    responseId: completion?.id ?? null,
    choiceCount: completion?.choices?.length ?? 0,
    firstMessage: completion?.choices?.[0]?.message ?? null,
    completionKeys: completion ? Object.keys(completion) : []
  };
}

function resolveRegion(baseUrl) {
  if (baseUrl.includes("dashscope-intl")) {
    return "sg-singapore";
  }

  if (baseUrl.includes("dashscope-us")) {
    return "us-virginia";
  }

  return "cn-beijing";
}

function readSelectedProvider() {
  return process.env.STORY_PROVIDER?.trim().toLowerCase() || DEFAULT_PROVIDER;
}

function readModel() {
  return process.env.QWEN_MODEL?.trim() || DEFAULT_MODEL;
}

function readBaseUrl() {
  return process.env.QWEN_BASE_URL?.trim() || DEFAULT_BASE_URL;
}

function getClient(config) {
  if (!config.hasApiKey) {
    return null;
  }

  if (
    !cachedClient ||
    cachedClientKey !== process.env.QWEN_API_KEY ||
    cachedClientBaseUrl !== config.baseUrl
  ) {
    cachedClient = new OpenAI({
      apiKey: process.env.QWEN_API_KEY,
      baseURL: config.baseUrl
    });
    cachedClientKey = process.env.QWEN_API_KEY;
    cachedClientBaseUrl = config.baseUrl;
  }

  return cachedClient;
}

function extractCompletionText(completion) {
  const content = completion.choices?.[0]?.message?.content;

  if (typeof content === "string") {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((item) => item?.text || "")
      .join("")
      .trim();
  }

  return "";
}

function parseJsonPayload(text) {
  const trimmed = text.trim();

  try {
    return JSON.parse(trimmed);
  } catch {}

  const fencedMatch = trimmed.match(/```json\s*([\s\S]*?)```/i) || trimmed.match(/```\s*([\s\S]*?)```/i);

  if (fencedMatch?.[1]) {
    return JSON.parse(fencedMatch[1].trim());
  }

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");

  if (start >= 0 && end > start) {
    return JSON.parse(trimmed.slice(start, end + 1));
  }

  throw new Error("translation_json_parse_failed");
}

export function getStoryProviderConfig() {
  const selectedProvider = readSelectedProvider();
  const baseUrl = readBaseUrl();
  const hasApiKey = Boolean(process.env.QWEN_API_KEY);

  return {
    selectedProvider,
    model: readModel(),
    hasApiKey,
    baseUrl,
    region: resolveRegion(baseUrl),
    enabled: selectedProvider === "qwen" && hasApiKey
  };
}

export async function generateFinalStoryWithQwen({ request, source, outline }) {
  const config = getStoryProviderConfig();
  const baseMeta = {
    selectedProvider: config.selectedProvider,
    model: config.model,
    hasApiKey: config.hasApiKey,
    baseUrl: config.baseUrl,
    region: config.region,
    attemptedRemoteRequest: false,
    remoteRequestSucceeded: false
  };

  if (config.selectedProvider !== "qwen") {
    return {
      ok: false,
      ...baseMeta,
      failureReason: "provider_not_qwen"
    };
  }

  if (!config.hasApiKey) {
    return {
      ok: false,
      ...baseMeta,
      failureReason: "missing_qwen_api_key"
    };
  }

  const client = getClient(config);

  if (!client) {
    return {
      ok: false,
      ...baseMeta,
      failureReason: "qwen_client_unavailable",
      failure: {
        message: "Qwen client is unavailable.",
        status: null,
        code: null,
        type: null,
        name: "QwenClientUnavailable",
        responseData: null
      }
    };
  }

  try {
    logQwenDebug("configuration", {
      selectedProvider: config.selectedProvider,
      model: config.model,
      baseUrl: config.baseUrl,
      hasApiKey: config.hasApiKey,
      promptMode: request.promptMode
    });
    logQwenDebug("request-issued", {
      selectedProvider: config.selectedProvider,
      model: config.model,
      baseUrl: config.baseUrl,
      hasApiKey: config.hasApiKey,
      attemptedRemoteRequest: true,
      promptMode: request.promptMode
    });

    const completion = await client.chat.completions.create({
      model: config.model,
      messages: [
        {
          role: "system",
          content: buildModelStoryInstructions()
        },
        {
          role: "user",
          content: buildModelStoryInput({
            request,
            source,
            outline
          })
        }
      ]
    });

    const text = extractCompletionText(completion);

    if (!text) {
      logQwenDebug("empty-response", buildEmptyResponseSummary(completion));

      return {
        ok: false,
        ...baseMeta,
        attemptedRemoteRequest: true,
        remoteRequestSucceeded: false,
        failureReason: "empty_qwen_response",
        responseId: completion.id,
        failure: {
          message: "Qwen returned an empty completion payload.",
          status: null,
          code: null,
          type: null,
          name: "EmptyQwenResponse",
          responseData: buildEmptyResponseSummary(completion)
        }
      };
    }

    logQwenDebug("success", {
      responseId: completion.id ?? null,
      hasChoices: Boolean(completion?.choices?.length),
      textPreview: truncateText(text, 200)
    });

    return {
      ok: true,
      ...baseMeta,
      attemptedRemoteRequest: true,
      remoteRequestSucceeded: true,
      failureReason: null,
      responseId: completion.id,
      text
    };
  } catch (error) {
    const failure = summarizeFailure(error);

    logQwenDebug("error", {
      selectedProvider: config.selectedProvider,
      model: config.model,
      baseUrl: config.baseUrl,
      hasApiKey: config.hasApiKey,
      attemptedRemoteRequest: true,
      failure
    });

    return {
      ok: false,
      ...baseMeta,
      attemptedRemoteRequest: true,
      remoteRequestSucceeded: false,
      failureReason: failure.message,
      failure
    };
  }
}

export async function translateStoryPackageWithQwen({ title, outline, finalStory }) {
  const config = getStoryProviderConfig();
  const baseMeta = {
    selectedProvider: config.selectedProvider,
    model: config.model,
    hasApiKey: config.hasApiKey,
    baseUrl: config.baseUrl,
    region: config.region
  };

  if (config.selectedProvider !== "qwen" || !config.hasApiKey) {
    return {
      ok: false,
      ...baseMeta,
      failureReason: config.selectedProvider !== "qwen" ? "provider_not_qwen" : "missing_qwen_api_key"
    };
  }

  const client = getClient(config);

  if (!client) {
    return {
      ok: false,
      ...baseMeta,
      failureReason: "qwen_client_unavailable"
    };
  }

  try {
    logQwenDebug("translation-request-issued", {
      selectedProvider: config.selectedProvider,
      model: config.model,
      baseUrl: config.baseUrl,
      hasApiKey: config.hasApiKey
    });

    const completion = await client.chat.completions.create({
      model: config.model,
      messages: [
        {
          role: "system",
          content: buildStoryTranslationInstructions()
        },
        {
          role: "user",
          content: buildStoryTranslationInput({
            title,
            outline,
            finalStory
          })
        }
      ]
    });

    const text = extractCompletionText(completion);

    if (!text) {
      logQwenDebug("translation-empty-response", buildEmptyResponseSummary(completion));

      return {
        ok: false,
        ...baseMeta,
        failureReason: "empty_translation_response"
      };
    }

    const parsed = parseJsonPayload(text);

    if (!Array.isArray(parsed?.outline) || !Array.isArray(parsed?.finalStory)) {
      throw new Error("translation_shape_invalid");
    }

    logQwenDebug("translation-success", {
      responseId: completion.id ?? null,
      outlineCount: parsed.outline.length,
      paragraphCount: parsed.finalStory.length,
      textPreview: truncateText(parsed.finalStory[0] || "", 160)
    });

    return {
      ok: true,
      ...baseMeta,
      responseId: completion.id,
      story: {
        title: typeof parsed.title === "string" && parsed.title.trim() ? parsed.title.trim() : title,
        outline: parsed.outline.map((item) => String(item).trim()).filter(Boolean),
        finalStory: parsed.finalStory.map((item) => String(item).trim()).filter(Boolean)
      }
    };
  } catch (error) {
    const failure = summarizeFailure(error);

    logQwenDebug("translation-error", {
      selectedProvider: config.selectedProvider,
      model: config.model,
      failure
    });

    return {
      ok: false,
      ...baseMeta,
      failureReason: failure.message,
      failure
    };
  }
}
