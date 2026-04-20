function formatKeywordRoles(assignments) {
  return assignments.map((assignment) => `${assignment.term} -> ${assignment.labels.en}`).join("\n");
}

function formatKeywordGuidance(assignments) {
  return assignments
    .map(
      (assignment) =>
        `- ${assignment.term}: weave it in naturally; it can anchor the story as ${assignment.labels.en}`
    )
    .join("\n");
}

function buildLengthDirective(lengthKey) {
  if (lengthKey === "flash") {
    return "Write 3 concise paragraphs.";
  }

  if (lengthKey === "extended") {
    return "Write 5 paragraphs with a fuller middle stretch.";
  }

  return "Write 4 balanced paragraphs.";
}

function buildGuidedBeatSummary(source) {
  return [
    `Opening: place ${source.protagonist.name} inside a specific scene shaped by ${source.genre.labels.en.toLowerCase()} tension.`,
    `Development: let the pressure grow through action, discovery, or friction around the brief and keywords.`,
    `Turn: make a visible change happen in the world, not just in the protagonist's thoughts.`,
    `Ending: land the ${source.ending.labels.en.toLowerCase()} tendency through consequence rather than narration.`
  ].join("\n");
}

export function buildStoryHarnessPrompt({ request, source, outline }) {
  return [
    "You are StorySmith's story-generation harness.",
    "Use the brief and control layer as guidance rather than a rigid execution checklist.",
    `Theme: ${request.theme}`,
    `Keywords: ${request.keywords}`,
    `Style: ${request.style}`,
    `Length target: ${request.length}`,
    `Ending tendency: ${request.ending}`,
    `Prompt mode: ${request.promptMode}`,
    `Genre route: ${source.genre.labels.en}`,
    `Conflict type: ${source.conflictType.en}`,
    `Core tension: ${source.conflict.en}`,
    `Ending mechanism: ${source.endingMechanism.en}`,
    "Outline guidance:",
    ...outline.map((beat, index) => `${index + 1}. ${beat}`),
    "Keyword guidance:",
    formatKeywordGuidance(source.keywordAssignments)
  ].join("\n");
}

export function buildModelStoryInstructions() {
  return [
    "You are StorySmith's story-writing model.",
    "Write only the final English short story body.",
    "Do not include a title, labels, bullet points, notes, or explanations.",
    "Do not mention prompts, systems, pipelines, tools, outlines, or models.",
    "Write a believable short story, not a product demo and not an abstract literary exercise.",
    "Favor concrete setting details, physical action, selective dialogue, and visible consequences.",
    "Let the story feel lived-in, causal, and emotionally credible.",
    "Avoid generic lyrical filler, vague introspection, and template-like sentimental prose.",
    "Keep the style and ending tendency visible through what happens, not through decorative wording."
  ].join(" ");
}

function buildStructuredStoryInput({ request, source, outline }) {
  return [
    "Create the final story from this controlled package.",
    "",
    "Brief",
    `Theme: ${request.theme}`,
    `Keywords: ${request.keywords}`,
    `Style: ${source.style.labels.en}`,
    `Length: ${source.length.labels.en}`,
    `Ending tendency: ${source.ending.labels.en}`,
    "",
    "Control layer",
    `Genre route: ${source.genre.labels.en}`,
    `Narrative skeleton: ${source.skeleton.labels.en}`,
    `Conflict type: ${source.conflictType.en}`,
    `Progression mode: ${source.progressionMode.en}`,
    `Action node: ${source.actionNode.en}`,
    `External change: ${source.externalChange.en}`,
    `Ending mechanism: ${source.endingMechanism.en}`,
    "",
    "Keyword roles",
    formatKeywordRoles(source.keywordAssignments),
    "",
    "Outline",
    ...outline.map((beat, index) => `${index + 1}. ${beat}`),
    "",
    "Requirements",
    buildLengthDirective(source.length.key),
    "Make the scenes read like a real short story, not a plot summary.",
    "Keep the genre legible through action, conflict, and outcome.",
    "Ensure the protagonist does something observable and the world changes in response.",
    "Keep the ending mechanism visible in the final paragraph.",
    "Output only the story body in English."
  ].join("\n");
}

function buildGuidedStoryInput({ request, source }) {
  return [
    "Write a natural short story from this brief.",
    "",
    "Creative brief",
    `Theme: ${request.theme}`,
    `Keywords: ${request.keywords}`,
    `Style: ${source.style.labels.en}`,
    `Length: ${source.length.labels.en}`,
    `Ending tendency: ${source.ending.labels.en}`,
    "",
    "Story direction",
    `Genre route: ${source.genre.labels.en}`,
    `Core tension: ${source.conflict.en}`,
    `Desired ending mechanism: ${source.endingMechanism.en}`,
    "",
    "Keyword guidance",
    formatKeywordGuidance(source.keywordAssignments),
    "",
    "Suggested arc",
    buildGuidedBeatSummary(source),
    "",
    "Writing requirements",
    buildLengthDirective(source.length.key),
    "Let scenes unfold naturally instead of following an obvious checklist.",
    "Use specific places, gestures, objects, and consequences.",
    "Make at least one action change the external situation.",
    "Use short stretches of dialogue if they help the story feel human.",
    "Output only the story body in English."
  ].join("\n");
}

function buildMinimalStoryInput({ request, source }) {
  return [
    "Write a natural short story from this brief.",
    "",
    `Theme: ${request.theme}`,
    `Keywords: ${request.keywords}`,
    `Style: ${source.style.labels.en}`,
    `Length: ${source.length.labels.en}`,
    `Ending tendency: ${source.ending.labels.en}`,
    `Genre flavor: ${source.genre.labels.en}`,
    "",
    "Keep the keywords natural and story-bearing.",
    "Make the scenes specific, causal, and concrete.",
    "Avoid abstract melancholy, generic lyricism, and template-like prose.",
    "Show action, consequence, and a real ending.",
    buildLengthDirective(source.length.key),
    "Output only the story body in English."
  ].join("\n");
}

export function buildModelStoryInput({ request, source, outline }) {
  if (request.promptMode === "structured") {
    return buildStructuredStoryInput({ request, source, outline });
  }

  if (request.promptMode === "minimal") {
    return buildMinimalStoryInput({ request, source });
  }

  return buildGuidedStoryInput({ request, source, outline });
}

export function buildStoryTranslationInstructions() {
  return [
    "You are StorySmith's bilingual localization model.",
    "Translate the provided English story package into natural Simplified Chinese.",
    "Preserve the same events, same order, same causal logic, and same ending.",
    "Do not add or remove plot details.",
    "Do not summarize.",
    "Do not explain your choices.",
    "Return valid JSON only."
  ].join(" ");
}

export function buildStoryTranslationInput({ title, outline, finalStory }) {
  return JSON.stringify(
    {
      task: "Translate this story package from English into Simplified Chinese while preserving the same plot and structure.",
      output_format: {
        title: "string",
        outline: ["string"],
        finalStory: ["string"]
      },
      story: {
        title,
        outline,
        finalStory
      }
    },
    null,
    2
  );
}
