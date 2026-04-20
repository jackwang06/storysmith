function createOption(value, en, zh) {
  return {
    value,
    labels: {
      en,
      zh
    }
  };
}

export const styleOptions = [
  createOption("cinematic", "Cinematic", "电影感"),
  createOption("whimsical", "Whimsical", "奇趣感"),
  createOption("noir", "Noir", "黑色叙事"),
  createOption("mythic", "Mythic", "神话感"),
  createOption("cozy", "Cozy", "温暖治愈")
];

export const lengthOptions = [
  createOption("flash", "Flash", "闪小说"),
  createOption("short", "Short Story", "短篇"),
  createOption("extended", "Extended Scene", "扩展篇幅")
];

export const endingOptions = [
  createOption("hopeful", "Hopeful", "希望感"),
  createOption("bittersweet", "Bittersweet", "苦乐参半"),
  createOption("twist", "Twist", "反转"),
  createOption("ambiguous", "Ambiguous", "开放式")
];

export function getOptionLabel(options, target, locale = "en") {
  return options.find((option) => option.value === target)?.labels[locale] ?? target;
}

export function getLocalizedOptions(options, locale = "en") {
  return options.map((option) => ({
    value: option.value,
    label: option.labels[locale] ?? option.labels.en
  }));
}

export const storyRequestDefaults = {
  theme: "A midnight train carrying letters that were never sent",
  keywords: "station clock, velvet envelope, second chance",
  style: "cinematic",
  length: "short",
  ending: "bittersweet"
};

function normalizeText(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function buildAllowedValues(options) {
  return new Set(options.map((option) => option.value));
}

const allowedStyles = buildAllowedValues(styleOptions);
const allowedLengths = buildAllowedValues(lengthOptions);
const allowedEndings = buildAllowedValues(endingOptions);
const allowedPromptModes = new Set(["guided", "structured", "minimal"]);

export function normalizeStoryRequest(input = {}) {
  const request = {
    theme: normalizeText(input.theme) || storyRequestDefaults.theme,
    keywords: normalizeText(input.keywords) || storyRequestDefaults.keywords,
    style: allowedStyles.has(input.style) ? input.style : storyRequestDefaults.style,
    length: allowedLengths.has(input.length) ? input.length : storyRequestDefaults.length,
    ending: allowedEndings.has(input.ending) ? input.ending : storyRequestDefaults.ending,
    promptMode: allowedPromptModes.has(input.promptMode) ? input.promptMode : "guided"
  };

  return request;
}

export function validateStoryRequest(input = {}) {
  const normalized = normalizeStoryRequest(input);
  const errors = [];

  if (!normalized.theme) {
    errors.push("Theme is required.");
  }

  if (!normalized.keywords) {
    errors.push("Keywords are required.");
  }

  if (normalized.theme.length > 180) {
    errors.push("Theme must be 180 characters or fewer.");
  }

  if (normalized.keywords.length > 180) {
    errors.push("Keywords must be 180 characters or fewer.");
  }

  return {
    ok: errors.length === 0,
    errors,
    value: normalized
  };
}
