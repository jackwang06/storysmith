import { normalizeStoryRequest } from "@/schemas/story";
import { buildStorySource, renderStoryPackage } from "@/lib/story-engine.mjs";
import { generateFinalStoryWithQwen, getStoryProviderConfig } from "@/lib/providers/qwen-story";

function normalizeParagraphs(text, expectedCount) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  if (paragraphs.length > 1) {
    return paragraphs;
  }

  const sentences = text
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);

  if (!sentences.length) {
    return [];
  }

  if (sentences.length <= expectedCount) {
    return sentences;
  }

  const chunkSize = Math.ceil(sentences.length / expectedCount);
  const chunks = [];

  for (let index = 0; index < sentences.length; index += chunkSize) {
    chunks.push(sentences.slice(index, index + chunkSize).join(" "));
  }

  return chunks;
}

function logProviderEvent(event, payload) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  console.log(`[story-provider] ${event}`, payload);
}

export function buildLocalStoryResult(input) {
  const request = normalizeStoryRequest(input);
  const source = buildStorySource(request);
  const storyPackage = renderStoryPackage(source, "en");

  return {
    ...storyPackage,
    meta: {
      ...storyPackage.meta,
      provider: "local",
      model: "story-engine",
      usedFallback: false
    },
    source
  };
}

export async function buildHybridStoryResult(input) {
  const request = normalizeStoryRequest(input);
  const source = buildStorySource(request);
  const storyPackage = renderStoryPackage(source, "en");
  const localStory = storyPackage.finalStory;
  const providerConfig = getStoryProviderConfig();
  let finalStory = localStory;
  let providerMeta = {
    selectedProvider: providerConfig.selectedProvider,
    effectiveProvider: "local",
    model: providerConfig.model,
    promptMode: request.promptMode,
    hasApiKey: providerConfig.hasApiKey,
    baseUrl: providerConfig.baseUrl,
    region: providerConfig.region,
    attemptedRemoteRequest: false,
    remoteRequestSucceeded: false,
    usedFallback: providerConfig.selectedProvider === "local" ? false : true,
    failureReason: providerConfig.selectedProvider === "local" ? null : "provider_not_attempted",
    errorStatus: null,
    errorCode: null,
    errorType: null,
    errorName: null,
    failure: null
  };

  logProviderEvent("configuration", {
    selectedProvider: providerConfig.selectedProvider,
    model: providerConfig.model,
    hasApiKey: providerConfig.hasApiKey,
    baseUrl: providerConfig.baseUrl,
    region: providerConfig.region,
    promptMode: request.promptMode
  });

  const providerResult =
    providerConfig.selectedProvider === "qwen"
      ? await generateFinalStoryWithQwen({
          request,
          source,
          outline: storyPackage.outline
        })
      : {
          ok: false,
          selectedProvider: providerConfig.selectedProvider,
          model: providerConfig.model,
          hasApiKey: providerConfig.hasApiKey,
          baseUrl: providerConfig.baseUrl,
          region: providerConfig.region,
          attemptedRemoteRequest: false,
          remoteRequestSucceeded: false,
          failureReason: providerConfig.selectedProvider === "local" ? null : "unsupported_provider",
          failure: null
        };

  logProviderEvent("remote-attempt", {
    selectedProvider: providerResult.selectedProvider,
    model: providerResult.model,
    hasApiKey: providerResult.hasApiKey,
    baseUrl: providerResult.baseUrl,
    attemptedRemoteRequest: providerResult.attemptedRemoteRequest,
    remoteRequestSucceeded: providerResult.remoteRequestSucceeded,
    failureReason: providerResult.failureReason
  });

  if (providerConfig.selectedProvider === "local") {
    providerMeta = {
      ...providerMeta,
      usedFallback: false,
      failureReason: null
    };
  } else if (providerResult.ok) {
    const normalizedStory = normalizeParagraphs(
      providerResult.text,
      source.lengthPlan.paragraphCount
    );

    if (normalizedStory.length) {
      finalStory = normalizedStory;

      providerMeta = {
        selectedProvider: providerResult.selectedProvider,
        effectiveProvider: "qwen",
        model: providerResult.model,
        promptMode: request.promptMode,
        hasApiKey: providerResult.hasApiKey,
        baseUrl: providerResult.baseUrl,
        region: providerResult.region,
        attemptedRemoteRequest: providerResult.attemptedRemoteRequest,
        remoteRequestSucceeded: providerResult.remoteRequestSucceeded,
        responseId: providerResult.responseId,
        usedFallback: false,
        failureReason: null,
        errorStatus: null,
        errorCode: null,
        errorType: null,
        errorName: null,
        failure: null
      };
    } else {
      providerMeta = {
        selectedProvider: providerResult.selectedProvider,
        effectiveProvider: "local",
        model: providerResult.model,
        promptMode: request.promptMode,
        hasApiKey: providerResult.hasApiKey,
        baseUrl: providerResult.baseUrl,
        region: providerResult.region,
        attemptedRemoteRequest: providerResult.attemptedRemoteRequest,
        remoteRequestSucceeded: providerResult.remoteRequestSucceeded,
        usedFallback: true,
        failureReason: "invalid_story_shape",
        errorStatus: null,
        errorCode: null,
        errorType: null,
        errorName: null,
        failure: null
      };
    }
  } else {
    providerMeta = {
      selectedProvider: providerResult.selectedProvider ?? providerConfig.selectedProvider,
      effectiveProvider: "local",
      model: providerResult.model ?? providerConfig.model,
      promptMode: request.promptMode,
      hasApiKey: providerResult.hasApiKey ?? providerConfig.hasApiKey,
      baseUrl: providerResult.baseUrl ?? providerConfig.baseUrl,
      region: providerResult.region ?? providerConfig.region,
      attemptedRemoteRequest: providerResult.attemptedRemoteRequest ?? false,
      remoteRequestSucceeded: providerResult.remoteRequestSucceeded ?? false,
      usedFallback: true,
      failureReason: providerResult.failureReason,
      errorStatus: providerResult.failure?.status ?? null,
      errorCode: providerResult.failure?.code ?? null,
      errorType: providerResult.failure?.type ?? null,
      errorName: providerResult.failure?.name ?? null,
      failure: providerResult.failure ?? null
    };
  }

  logProviderEvent("result", {
    selectedProvider: providerMeta.selectedProvider,
    effectiveProvider: providerMeta.effectiveProvider,
    model: providerMeta.model,
    promptMode: providerMeta.promptMode,
    hasApiKey: providerMeta.hasApiKey,
    baseUrl: providerMeta.baseUrl,
    attemptedRemoteRequest: providerMeta.attemptedRemoteRequest,
    remoteRequestSucceeded: providerMeta.remoteRequestSucceeded,
    usedFallback: providerMeta.usedFallback,
    failureReason: providerMeta.failureReason,
    errorStatus: providerMeta.errorStatus,
    errorCode: providerMeta.errorCode,
    errorType: providerMeta.errorType,
    errorName: providerMeta.errorName
  });

  return {
    ...storyPackage,
    finalStory,
    meta: {
      ...storyPackage.meta,
      provider: providerMeta.effectiveProvider,
      model: providerMeta.model,
      usedFallback: providerMeta.usedFallback
    },
    provider: providerMeta,
    source
  };
}
