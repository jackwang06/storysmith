export const generationStageKeys = ["analyze", "outline", "story"];

export const uiCopy = {
  en: {
    languageSwitch: {
      label: "Language",
      options: {
        en: "EN",
        zh: "中文"
      }
    },
    hero: {
      kicker: "AI Story Workspace",
      title: "Craft short stories from a focused creative brief.",
      description:
        "Set the theme, tone, length, and ending preference. StorySmith turns the brief into a focused outline and a polished draft.",
      stats: [
        { label: "Brief Inputs", value: "5 creative controls" },
        { label: "Generation Flow", value: "3 guided stages" },
        { label: "Output", value: "English and Chinese" }
      ]
    },
    form: {
      eyebrow: "Story Brief",
      title: "Guide the story generation",
      description:
        "Describe the story you want to create. StorySmith will shape the structure before drafting the full narrative.",
      labels: {
        theme: "Theme",
        keywords: "Keywords",
        style: "Style",
        length: "Length",
        ending: "Ending"
      },
      placeholders: {
        theme: "A lighthouse keeper hiding a promise",
        keywords: "storm glass, missing map, final summer"
      },
      stagesTitle: "Generation Stages",
      idleHelp: "StorySmith will analyze your brief, design the outline, and write the story.",
      runningHelp:
        "StorySmith is moving through each creative stage to assemble your story package.",
      errorTitle: "Generation unavailable",
      errorFallback:
        "StorySmith could not complete the server request. Please review your brief or try again in a moment.",
      translationErrorTitle: "Translation unavailable",
      translationErrorFallback:
        "StorySmith could not translate this story right now. Please try again in a moment.",
      generate: "Generate Story",
      generating: "Generating Story..."
    },
    stages: {
      analyze: {
        title: "Analyze Story Brief",
        description: "Classifying story mode, conflict pattern, and structural constraints from the brief."
      },
      outline: {
        title: "Design Story Outline",
        description: "Selecting the narrative skeleton and assigning distinct roles to the keywords."
      },
      story: {
        title: "Write Final Story",
        description: "Expanding the routed outline into a full story with style and pacing applied."
      }
    },
    loading: {
      eyebrow: "Generation Progress",
      title: "Creating your story package",
      currentStage: "Current Stage",
      cards: {
        outline: {
          title: "Story Outline",
          description: "Organizing the narrative beats before the full draft appears."
        },
        story: {
          title: "Final Story",
          description: "Writing the short story with scene movement and emotional payoff."
        }
      }
    },
    results: {
      eyebrow: "Generated Story Package",
      outline: {
        eyebrow: "Story Outline",
        title: "Narrative Outline",
        description: "A beat-by-beat plan that keeps the final story focused and coherent.",
        beatLabel: "Beat"
      },
      story: {
        eyebrow: "Final Story",
        title: "Generated Story",
        description: "A complete short story generated from your current brief."
      },
      actions: {
        copy: "Copy Story",
        copied: "Copied",
        download: "Download .txt",
        downloaded: "Downloaded",
        translate: "Translate to Chinese",
        translating: "Translating...",
        translated: "Chinese Ready"
      },
      translation: {
        title: "Chinese Translation",
        description:
          "The interface is already in Chinese. Translate the generated story only when you need a Chinese reading version.",
        hint: "The story content below is still English until you request translation."
      }
    }
  },
  zh: {
    languageSwitch: {
      label: "语言",
      options: {
        en: "EN",
        zh: "中文"
      }
    },
    hero: {
      kicker: "AI 故事工作台",
      title: "从结构化 brief 出发，快速生成一篇可展示的短故事。",
      description:
        "设置主题、风格、篇幅和结局倾向，StorySmith 会将 brief 转化为故事大纲和正文初稿。",
      stats: [
        { label: "输入参数", value: "5 项创作控制" },
        { label: "生成流程", value: "3 个可感知阶段" },
        { label: "输出能力", value: "中英文切换展示" }
      ]
    },
    form: {
      eyebrow: "故事输入",
      title: "设定这次故事创作方向",
      description:
        "输入你希望生成的故事 brief，StorySmith 会先理解结构，再生成完整正文。",
      labels: {
        theme: "主题",
        keywords: "关键词",
        style: "风格",
        length: "篇幅",
        ending: "结局倾向"
      },
      placeholders: {
        theme: "一个守灯人藏起了未兑现的承诺",
        keywords: "风暴玻璃, 失落地图, 最后一个夏天"
      },
      stagesTitle: "生成阶段",
      idleHelp: "StorySmith 会依次分析 brief、设计大纲并生成故事。",
      runningHelp: "StorySmith 正在按阶段完成本次故事生成。",
      errorTitle: "生成暂时不可用",
      errorFallback: "本次服务端生成没有完成，请检查输入后重试，或稍后再试。",
      translationErrorTitle: "翻译暂时不可用",
      translationErrorFallback: "当前还不能把这篇故事翻译成中文，请稍后再试。",
      generate: "生成故事",
      generating: "生成中..."
    },
    stages: {
      analyze: {
        title: "分析故事需求",
        description: "根据 brief 判断题材模式、冲突类型和结构约束。"
      },
      outline: {
        title: "设计故事大纲",
        description: "选择叙事骨架，并为关键词分配不同剧情职能。"
      },
      story: {
        title: "生成完整故事",
        description: "在已分化的大纲基础上扩写正文，并注入风格与节奏。"
      }
    },
    loading: {
      eyebrow: "生成进度",
      title: "正在生成你的故事包",
      currentStage: "当前阶段",
      cards: {
        outline: {
          title: "故事大纲",
          description: "正在整理主要情节点和情绪推进，确保结构先成立。"
        },
        story: {
          title: "完整故事",
          description: "正在根据风格和结局倾向撰写完整短篇。"
        }
      }
    },
    results: {
      eyebrow: "生成结果",
      outline: {
        eyebrow: "故事大纲",
        title: "叙事大纲",
        description: "用清晰的情节点规划故事弧线，保证正文展开时依然聚焦。",
        beatLabel: "情节"
      },
      story: {
        eyebrow: "完整故事",
        title: "生成故事",
        description: "基于当前 brief 生成的完整短篇故事。"
      },
      actions: {
        copy: "复制故事",
        copied: "已复制",
        download: "下载 .txt",
        downloaded: "已下载",
        translate: "翻译成中文",
        translating: "翻译中...",
        translated: "中文已就绪"
      },
      translation: {
        title: "中文翻译",
        description: "界面已经切换为中文；如果你需要中文正文，再主动发起一次翻译即可。",
        hint: "在你点击翻译前，下方故事内容仍会保持英文原文。"
      }
    }
  }
};

export function getCopy(locale = "en") {
  return uiCopy[locale] ?? uiCopy.en;
}

export function getGenerationStages(locale = "en") {
  const copy = getCopy(locale);

  return generationStageKeys.map((key, index) => ({
    key,
    step: index + 1,
    title: copy.stages[key].title,
    description: copy.stages[key].description
  }));
}
