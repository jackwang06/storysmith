import { getCopy } from "@/lib/ui-copy";
import {
  endingOptions,
  getOptionLabel,
  lengthOptions,
  styleOptions
} from "@/schemas/story";

const genreLabels = {
  family: {
    en: "Family / Everyday",
    zh: "家庭 / 日常"
  },
  youth: {
    en: "Youth / Memory",
    zh: "青春 / 回忆"
  },
  mystery: {
    en: "Mystery / Secret",
    zh: "悬疑 / 秘密"
  },
  adventure: {
    en: "Adventure / Growth",
    zh: "冒险 / 成长"
  },
  fantasy: {
    en: "Fantasy / Fable",
    zh: "奇幻 / 寓言"
  }
};

function getGenreLabel(target, locale = "en") {
  return genreLabels[target]?.[locale] ?? target;
}

export function localizeStoryResult(result, locale = "en") {
  const localizedSubtitle = `${getGenreLabel(result.meta.genre, locale)} · ${getOptionLabel(styleOptions, result.meta.style, locale)} · ${getOptionLabel(lengthOptions, result.meta.length, locale)} · ${getOptionLabel(endingOptions, result.meta.ending, locale)}`;
  const localizedPackage =
    locale === "zh" && result.localized?.zh
      ? {
          title: result.localized.zh.title,
          subtitle: localizedSubtitle,
          outline: result.localized.zh.outline,
          finalStory: result.localized.zh.finalStory,
          meta: {
            ...result.meta
          }
        }
      : null;
  const storyPackage = locale === "en" ? result : localizedPackage ?? result;
  const meta = {
    ...result.meta,
    ...storyPackage.meta,
    styleLabel: getOptionLabel(styleOptions, storyPackage.meta.style, locale),
    lengthLabel: getOptionLabel(lengthOptions, storyPackage.meta.length, locale),
    endingLabel: getOptionLabel(endingOptions, storyPackage.meta.ending, locale),
    genreLabel: getGenreLabel(storyPackage.meta.genre, locale)
  };

  return {
    ...result,
    ...storyPackage,
    subtitle: localizedPackage?.subtitle ?? localizedSubtitle,
    meta
  };
}

export function buildExportText(result, copy) {
  return [
    result.title,
    "",
    result.subtitle,
    "",
    `${copy.results.outline.eyebrow}`,
    ...result.outline.map((item, index) => `${copy.results.outline.beatLabel} ${index + 1}: ${item}`),
    "",
    `${copy.results.story.eyebrow}`,
    ...result.finalStory
  ].join("\n");
}
