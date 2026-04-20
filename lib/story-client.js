import { generationStageKeys } from "@/lib/ui-copy";

const generationStageDelays = [620, 820, 980];

function wait(duration) {
  return new Promise((resolve) => {
    setTimeout(resolve, duration);
  });
}

async function playGenerationStages(onProgress) {
  for (let index = 0; index < generationStageKeys.length; index += 1) {
    onProgress(index);

    if (index < generationStageKeys.length - 1) {
      await wait(generationStageDelays[index]);
    }
  }
}

export async function requestStoryResult(request, onProgress) {
  const stagePromise = playGenerationStages(onProgress);

  const response = await fetch("/api/story", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(request)
  });

  const payload = await response.json();

  await stagePromise;

  if (!response.ok) {
    const message = payload?.details?.[0] || payload?.details || payload?.error || "Story generation failed.";
    throw new Error(message);
  }

  return payload;
}

export async function requestStoryTranslation(story) {
  const response = await fetch("/api/story/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: story.title,
      outline: story.outline,
      finalStory: story.finalStory
    })
  });

  const payload = await response.json();

  if (!response.ok) {
    const message = payload?.details?.[0] || payload?.failureReason || payload?.error || "Story translation failed.";
    throw new Error(message);
  }

  return payload;
}
