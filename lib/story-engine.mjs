const fallbackKeywords = ["sealed letter", "silver key", "last promise"];
const protagonistNames = ["Mara", "Iris", "Theo", "Nadia", "Jonah", "Leona", "Elias", "Rowan"];

const categoryKeywords = {
  place: [
    "station",
    "room",
    "house",
    "home",
    "shop",
    "kitchen",
    "town",
    "garden",
    "bridge",
    "school",
    "street",
    "harbor",
    "beach",
    "forest",
    "library",
    "tower",
    "island",
    "mountain",
    "valley",
    "river",
    "attic"
  ],
  character: [
    "mother",
    "father",
    "brother",
    "sister",
    "friend",
    "teacher",
    "captain",
    "witch",
    "boy",
    "girl",
    "uncle",
    "aunt",
    "grandmother",
    "grandfather",
    "detective",
    "child"
  ],
  abstract: [
    "promise",
    "truth",
    "chance",
    "secret",
    "guilt",
    "silence",
    "memory",
    "oath",
    "destiny",
    "regret",
    "love",
    "fear",
    "farewell",
    "summer",
    "dream",
    "future"
  ]
};

const genreProfiles = {
  family: {
    labels: {
      en: "Family / Everyday",
      zh: "家庭 / 日常"
    },
    protagonistPool: [
      {
        en: "an older daughter who keeps the household moving",
        zh: "一个勉强维持家里日常运转的长女"
      },
      {
        en: "a grandson trying to earn back ordinary trust",
        zh: "一个想把日常信任重新赢回来的外孙"
      },
      {
        en: "an older brother who became practical too early",
        zh: "一个太早学会扛事的哥哥"
      }
    ],
    counterpartPool: [
      {
        en: "a mother who has stopped asking direct questions",
        zh: "一个已经不再直接追问的母亲"
      },
      {
        en: "a younger sister preparing to leave home",
        zh: "一个正准备离家的妹妹"
      },
      {
        en: "a grandfather who still remembers the old version of the family",
        zh: "一个仍记得家里旧样子的外公"
      }
    ],
    settingPool: [
      {
        en: "a narrow kitchen above a family shop",
        zh: "家族小店楼上的狭窄厨房"
      },
      {
        en: "an apartment where dinner still sets the rhythm of the night",
        zh: "一个仍由晚饭时刻决定夜晚节奏的公寓"
      },
      {
        en: "a courtyard where everyone still hears everyone else's footsteps",
        zh: "一个谁都听得见彼此脚步声的院子"
      }
    ],
    skeletons: ["relationship_repair", "misunderstanding_clearance"],
    cues: [
      "family",
      "mother",
      "father",
      "brother",
      "sister",
      "home",
      "kitchen",
      "dinner",
      "shop",
      "wedding",
      "apartment",
      "grandmother",
      "grandfather"
    ]
  },
  youth: {
    labels: {
      en: "Youth / Memory",
      zh: "青春 / 回忆"
    },
    protagonistPool: [
      {
        en: "a senior student who knows the season is ending",
        zh: "一个知道这个季节快结束的毕业年学生"
      },
      {
        en: "a drummer trying to hold onto one last summer",
        zh: "一个想把最后一个夏天留住的鼓手"
      },
      {
        en: "a swimmer caught between leaving and staying",
        zh: "一个夹在离开与留下之间的游泳队队员"
      }
    ],
    counterpartPool: [
      {
        en: "the friend who used to make every plan first",
        zh: "那个曾经总是先开口安排一切的朋友"
      },
      {
        en: "a classmate carrying a goodbye they never delivered",
        zh: "一个一直没把告别说出口的同学"
      },
      {
        en: "the teammate who knows what the summer really cost",
        zh: "那个知道这个夏天真正代价的队友"
      }
    ],
    settingPool: [
      {
        en: "a school town that feels smaller every week",
        zh: "一个每过一周都显得更小一点的校园小镇"
      },
      {
        en: "a riverside walk where the light always looks like late August",
        zh: "一条总像停在八月底光线里的河边步道"
      },
      {
        en: "a rehearsal room still holding the warmth of long evenings",
        zh: "一个还留着漫长傍晚余温的排练室"
      }
    ],
    skeletons: ["misunderstanding_clearance", "relationship_repair", "mission_progress"],
    cues: [
      "summer",
      "school",
      "friend",
      "graduation",
      "class",
      "team",
      "campus",
      "youth",
      "memory",
      "farewell",
      "concert",
      "yearbook",
      "beach"
    ]
  },
  mystery: {
    labels: {
      en: "Mystery / Secret",
      zh: "悬疑 / 秘密"
    },
    protagonistPool: [
      {
        en: "a junior archivist who notices what others throw away",
        zh: "一个总能注意到别人忽略细节的初级档案员"
      },
      {
        en: "a reporter who only trusts facts that resist daylight",
        zh: "一个只相信经得起白天检验事实的记者"
      },
      {
        en: "a night watchman who has learned the building's wrong silences",
        zh: "一个熟悉这栋楼不对劲沉默方式的夜班看守"
      }
    ],
    counterpartPool: [
      {
        en: "a witness who is hiding more than they admit",
        zh: "一个嘴上说得不多、实际藏得更多的目击者"
      },
      {
        en: "the colleague who filed the wrong report on purpose",
        zh: "那个故意提交错误报告的同事"
      },
      {
        en: "a suspect who keeps appearing where they should not be",
        zh: "一个总出现在不该出现位置上的嫌疑人"
      }
    ],
    settingPool: [
      {
        en: "an archive building that changes personality after midnight",
        zh: "一到午夜就像换了性格的档案馆"
      },
      {
        en: "a rain-polished district full of shuttered shops and missing records",
        zh: "一片被雨打亮、满是闭店招牌与缺失记录的街区"
      },
      {
        en: "a station office where old cases still breathe through thin walls",
        zh: "一间旧案仍会隔着薄墙呼吸的站务办公室"
      }
    ],
    skeletons: ["secret_reveal", "misunderstanding_clearance"],
    cues: [
      "secret",
      "missing",
      "shadow",
      "clue",
      "case",
      "locked",
      "evidence",
      "investigate",
      "mystery",
      "detective",
      "archive",
      "record"
    ]
  },
  adventure: {
    labels: {
      en: "Adventure / Growth",
      zh: "冒险 / 成长"
    },
    protagonistPool: [
      {
        en: "a young courier carrying more than a delivery",
        zh: "一个送的不只是货物的年轻信使"
      },
      {
        en: "an apprentice cartographer trying to draw a safer way through danger",
        zh: "一个想画出更安全道路的学徒制图师"
      },
      {
        en: "a runaway scout who still wants to prove they can return",
        zh: "一个仍想证明自己还找得到归路的逃跑侦察员"
      }
    ],
    counterpartPool: [
      {
        en: "a companion whose courage runs ahead of caution",
        zh: "一个勇气总跑在谨慎前面的同伴"
      },
      {
        en: "the guide who knows where the road changes names",
        zh: "那个知道哪段路会突然改名的向导"
      },
      {
        en: "a rival traveler who needs the same destination for different reasons",
        zh: "一个因为不同理由想去同一目的地的竞争者"
      }
    ],
    settingPool: [
      {
        en: "a frontier route where weather and rumor travel at the same speed",
        zh: "一条天气和传闻跑得一样快的边地道路"
      },
      {
        en: "a mountain pass that rewards patience more than strength",
        zh: "一条比起力量更奖赏耐心的山口"
      },
      {
        en: "an island path where every shortcut asks for a price",
        zh: "一条每个捷径都要价的海岛路线"
      }
    ],
    skeletons: ["mission_progress", "fate_choice"],
    cues: [
      "journey",
      "quest",
      "map",
      "mountain",
      "island",
      "ship",
      "road",
      "expedition",
      "rescue",
      "adventure",
      "travel",
      "pass"
    ]
  },
  fantasy: {
    labels: {
      en: "Fantasy / Fable",
      zh: "奇幻 / 寓言"
    },
    protagonistPool: [
      {
        en: "a novice keeper asked to guard a rule older than memory",
        zh: "一个被要求守护比记忆更古老规则的新任守护者"
      },
      {
        en: "a clockmaker's apprentice who hears impossible instructions at dusk",
        zh: "一个总在黄昏听见不可能嘱托的钟匠学徒"
      },
      {
        en: "a village messenger who discovers promises can alter the weather",
        zh: "一个发现承诺会改变天气的村镇信使"
      }
    ],
    counterpartPool: [
      {
        en: "a quiet spirit who knows the cost of breaking a promise",
        zh: "一个知道违背承诺代价的沉默灵体"
      },
      {
        en: "the elder who remembers the world before the rule hardened",
        zh: "那个记得规则变硬之前世界模样的长者"
      },
      {
        en: "a friend who has already crossed one impossible boundary",
        zh: "一个已经跨过某道不可能边界的朋友"
      }
    ],
    settingPool: [
      {
        en: "a valley where objects keep the names of the people who touch them",
        zh: "一个物件会记住触碰者名字的山谷"
      },
      {
        en: "a river shrine that changes its path whenever a vow is broken",
        zh: "一个每逢誓言被打破就会改道的河神祠"
      },
      {
        en: "an orchard where lanterns bloom only for those who tell the truth",
        zh: "一个只为说真话的人亮起灯果的果园"
      }
    ],
    skeletons: ["fate_choice", "secret_reveal", "mission_progress"],
    cues: [
      "magic",
      "spell",
      "dragon",
      "forest",
      "moon",
      "oracle",
      "spirit",
      "myth",
      "legend",
      "curse",
      "prophecy",
      "lantern"
    ]
  }
};

const skeletonProfiles = {
  relationship_repair: {
    labels: {
      en: "Relationship Repair",
      zh: "关系修复"
    },
    rolePalettes: [
      ["keepsake", "shared_place", "healing_gesture"],
      ["routine_task", "meeting_place", "withheld_truth"]
    ]
  },
  misunderstanding_clearance: {
    labels: {
      en: "Misunderstanding Clearance",
      zh: "误解澄清"
    },
    rolePalettes: [
      ["rumor_seed", "shared_event", "clarifying_message"],
      ["witness_detail", "gathering_place", "apology_token"]
    ]
  },
  secret_reveal: {
    labels: {
      en: "Secret Reveal",
      zh: "秘密揭示"
    },
    rolePalettes: [
      ["clue", "hidden_place", "secret_truth"],
      ["false_lead", "missing_record", "revelation"]
    ]
  },
  mission_progress: {
    labels: {
      en: "Mission Progress",
      zh: "任务推进"
    },
    rolePalettes: [
      ["goal_marker", "ally_or_tool", "obstacle"],
      ["destination", "guide_or_resource", "final_gate"]
    ]
  },
  fate_choice: {
    labels: {
      en: "Fate Choice",
      zh: "命运选择"
    },
    rolePalettes: [
      ["omen", "guardian", "price_of_choice"],
      ["strange_rule", "relic", "sacrifice"]
    ]
  }
};

const roleDefinitions = {
  keepsake: {
    labels: {
      en: "keepsake",
      zh: "旧物信物"
    },
    categories: ["object", "abstract"]
  },
  shared_place: {
    labels: {
      en: "shared place",
      zh: "共同空间"
    },
    categories: ["place", "object"]
  },
  healing_gesture: {
    labels: {
      en: "healing gesture",
      zh: "修复动作"
    },
    categories: ["object", "abstract", "character"]
  },
  routine_task: {
    labels: {
      en: "daily task",
      zh: "日常任务"
    },
    categories: ["object", "abstract"]
  },
  meeting_place: {
    labels: {
      en: "meeting place",
      zh: "重逢地点"
    },
    categories: ["place", "object"]
  },
  withheld_truth: {
    labels: {
      en: "withheld truth",
      zh: "未说出口的真相"
    },
    categories: ["abstract", "object", "character"]
  },
  rumor_seed: {
    labels: {
      en: "rumor seed",
      zh: "误会起点"
    },
    categories: ["abstract", "object", "character"]
  },
  shared_event: {
    labels: {
      en: "shared event",
      zh: "共同事件"
    },
    categories: ["place", "object", "abstract"]
  },
  clarifying_message: {
    labels: {
      en: "clarifying message",
      zh: "澄清信息"
    },
    categories: ["abstract", "object", "character"]
  },
  witness_detail: {
    labels: {
      en: "witness detail",
      zh: "见证细节"
    },
    categories: ["character", "object", "abstract"]
  },
  gathering_place: {
    labels: {
      en: "gathering place",
      zh: "聚集场所"
    },
    categories: ["place", "object"]
  },
  apology_token: {
    labels: {
      en: "apology token",
      zh: "致歉信号"
    },
    categories: ["object", "abstract", "character"]
  },
  clue: {
    labels: {
      en: "clue",
      zh: "线索"
    },
    categories: ["object", "abstract", "character"]
  },
  hidden_place: {
    labels: {
      en: "hidden place",
      zh: "隐藏地点"
    },
    categories: ["place", "object"]
  },
  secret_truth: {
    labels: {
      en: "secret truth",
      zh: "隐藏真相"
    },
    categories: ["abstract", "object", "character"]
  },
  false_lead: {
    labels: {
      en: "false lead",
      zh: "误导线索"
    },
    categories: ["object", "abstract", "character"]
  },
  missing_record: {
    labels: {
      en: "missing record",
      zh: "缺失记录"
    },
    categories: ["object", "abstract", "place"]
  },
  revelation: {
    labels: {
      en: "revelation",
      zh: "揭示点"
    },
    categories: ["abstract", "character", "object"]
  },
  goal_marker: {
    labels: {
      en: "goal marker",
      zh: "目标标记"
    },
    categories: ["place", "object", "abstract"]
  },
  ally_or_tool: {
    labels: {
      en: "ally or tool",
      zh: "助力资源"
    },
    categories: ["character", "object"]
  },
  obstacle: {
    labels: {
      en: "obstacle",
      zh: "阻碍"
    },
    categories: ["abstract", "place", "character", "object"]
  },
  destination: {
    labels: {
      en: "destination",
      zh: "目的地"
    },
    categories: ["place", "object"]
  },
  guide_or_resource: {
    labels: {
      en: "guide or resource",
      zh: "向导资源"
    },
    categories: ["character", "object", "abstract"]
  },
  final_gate: {
    labels: {
      en: "final gate",
      zh: "最终门槛"
    },
    categories: ["place", "abstract", "object"]
  },
  omen: {
    labels: {
      en: "omen",
      zh: "征兆"
    },
    categories: ["abstract", "object"]
  },
  guardian: {
    labels: {
      en: "guardian",
      zh: "守门者"
    },
    categories: ["character", "object", "place"]
  },
  price_of_choice: {
    labels: {
      en: "price of choice",
      zh: "选择代价"
    },
    categories: ["abstract", "object", "character"]
  },
  strange_rule: {
    labels: {
      en: "strange rule",
      zh: "异常规则"
    },
    categories: ["abstract", "object"]
  },
  relic: {
    labels: {
      en: "relic",
      zh: "遗物 / 圣物"
    },
    categories: ["object", "character", "abstract"]
  },
  sacrifice: {
    labels: {
      en: "sacrifice",
      zh: "牺牲代价"
    },
    categories: ["abstract", "character", "object"]
  }
};

const roleHints = {
  keepsake: ["notebook", "photo", "ring", "recipe", "letter", "envelope", "watch", "coin"],
  shared_place: ["kitchen", "room", "roof", "shop", "home", "garden", "bridge", "station"],
  healing_gesture: ["apology", "promise", "song", "meal", "gift", "flower", "embrace"],
  routine_task: ["dinner", "shift", "repair", "delivery", "chores", "service"],
  meeting_place: ["platform", "rooftop", "hallway", "doorway", "dock", "gate"],
  withheld_truth: ["truth", "secret", "apology", "confession", "promise", "memory"],
  rumor_seed: ["rumor", "message", "glance", "accusation", "note"],
  shared_event: ["rehearsal", "festival", "match", "ceremony", "party", "shift"],
  clarifying_message: ["letter", "message", "apology", "recording", "statement", "confession"],
  witness_detail: ["witness", "photograph", "receipt", "ledger", "testimony"],
  gathering_place: ["roof", "hall", "yard", "office", "archive", "platform"],
  apology_token: ["ticket", "flower", "cake", "bracelet", "apology", "gift"],
  clue: ["ledger", "key", "note", "record", "ticket", "photo", "receipt", "clock"],
  hidden_place: ["cabinet", "archive", "attic", "drawer", "room", "locker", "tower"],
  secret_truth: ["statement", "truth", "name", "promise", "motive", "witness"],
  false_lead: ["map", "shadow", "rumor", "mask", "duplicate"],
  missing_record: ["ledger", "file", "record", "notebook", "register"],
  revelation: ["name", "statement", "promise", "truth", "memory"],
  goal_marker: ["map", "beacon", "compass", "gate", "ticket", "key", "signal"],
  ally_or_tool: ["rope", "compass", "friend", "lantern", "knife", "letter"],
  obstacle: ["storm", "gate", "bridge", "debt", "rule", "shadow"],
  destination: ["roof", "harbor", "island", "tower", "pass", "station"],
  guide_or_resource: ["letter", "guide", "compass", "friend", "song", "manual"],
  final_gate: ["gate", "bridge", "storm", "clock", "deadline", "threshold"],
  omen: ["moon", "lantern", "bell", "dream", "prophecy", "feather"],
  guardian: ["spirit", "keeper", "wolf", "statue", "lantern", "oracle"],
  price_of_choice: ["name", "memory", "promise", "voice", "shadow"],
  strange_rule: ["rule", "clock", "bell", "lantern", "oath", "season"],
  relic: ["ring", "lantern", "blade", "seed", "mirror", "crown"],
  sacrifice: ["name", "song", "promise", "memory", "key"]
};

const styleControls = {
  cinematic: {
    labels: {
      en: "Cinematic",
      zh: "电影感"
    },
    intro: {
      en: "The scene opens with a clean visual frame, as if the whole problem has been lit for a camera that refuses to blink.",
      zh: "开场像一个被镜头稳稳框住的画面，仿佛整场麻烦都被刻意打亮了。"
    },
    middle: {
      en: "The story advances through visual turns and scene shifts, letting movement carry the pressure instead of explanation.",
      zh: "故事通过镜头式的场景切换向前推进，让动作和画面代替直白解释。"
    },
    close: {
      en: "The ending leaves behind a final image strong enough to hold the emotion by itself.",
      zh: "结尾会留下一个足够独立承载情绪的最终画面。"
    },
    structureBias: 8
  },
  whimsical: {
    labels: {
      en: "Whimsical",
      zh: "奇趣感"
    },
    intro: {
      en: "Something slightly improbable enters early, making the world feel playful before it feels serious.",
      zh: "故事会较早引入一点轻微的不可能，让世界先显得奇妙，再显出分量。"
    },
    middle: {
      en: "Complications arrive by surprising turns and gentle reversals instead of pure confrontation.",
      zh: "中段更依赖出人意料的小转弯和轻巧反拨，而不是直接硬碰硬。"
    },
    close: {
      en: "The ending keeps a pocket of wonder alive even when the stakes are real.",
      zh: "即使代价真实，结尾也会保留一点轻盈的余韵。"
    },
    structureBias: 7
  },
  noir: {
    labels: {
      en: "Noir",
      zh: "黑色叙事"
    },
    intro: {
      en: "Information is held back on purpose, and the opening scene behaves like a question instead of an explanation.",
      zh: "信息会被有意压住，开场更像一道问题，而不是一段说明。"
    },
    middle: {
      en: "The middle leans on withheld motives, suspicion, and a pressure-cooker rhythm.",
      zh: "中段依赖隐瞒动机、怀疑链条和不断加压的节奏。"
    },
    close: {
      en: "The closing scene lands with clarity, but not necessarily comfort.",
      zh: "结尾追求清楚，却不承诺安稳。"
    },
    structureBias: 9
  },
  mythic: {
    labels: {
      en: "Mythic",
      zh: "神话感"
    },
    intro: {
      en: "An omen or rule appears early, so the story feels guided by something larger than the characters.",
      zh: "征兆或规则会较早出现，让故事从一开始就带着更大的命运牵引。"
    },
    middle: {
      en: "The middle favors vows, thresholds, and symbolic tests over casual incident.",
      zh: "中段偏向誓言、门槛和象征性试炼，而不是日常偶发事件。"
    },
    close: {
      en: "The ending resolves around consequence and legacy rather than simple relief.",
      zh: "结尾更强调后果和余响，而不是单纯松一口气。"
    },
    structureBias: 8
  },
  cozy: {
    labels: {
      en: "Cozy",
      zh: "温暖治愈"
    },
    intro: {
      en: "The opening spends time on domestic or familiar detail, grounding the conflict in ordinary life.",
      zh: "开场会多停留在熟悉的日常细节里，让冲突扎根在生活之中。"
    },
    middle: {
      en: "The middle prefers soft interaction, routine friction, and gradual trust-building.",
      zh: "中段更偏向温和互动、日常摩擦和慢慢恢复的信任。"
    },
    close: {
      en: "The ending returns the story to livable life, even if not everything can be repaired.",
      zh: "结尾会把故事送回仍然可以继续生活的地方，即使并非一切都已修好。"
    },
    structureBias: 7
  }
};

const lengthPlans = {
  flash: {
    labels: {
      en: "Flash",
      zh: "闪小说"
    },
    outlineCount: 3,
    paragraphCount: 3,
    structuralNote: {
      en: "compresses the conflict into a quick turn and immediate consequence",
      zh: "把冲突压缩成一次快速转折和直接后果"
    }
  },
  short: {
    labels: {
      en: "Short Story",
      zh: "短篇"
    },
    outlineCount: 4,
    paragraphCount: 4,
    structuralNote: {
      en: "balances setup, escalation, turning point, and resolution",
      zh: "在铺垫、升级、转折和收束之间保持均衡"
    }
  },
  extended: {
    labels: {
      en: "Extended Scene",
      zh: "扩展篇幅"
    },
    outlineCount: 5,
    paragraphCount: 5,
    structuralNote: {
      en: "adds a fuller middle stretch with a second layer of obstacle or discovery",
      zh: "会加入更完整的中段展开，让阻碍或发现出现第二层推进"
    }
  }
};

const endingPlans = {
  hopeful: {
    labels: {
      en: "Hopeful",
      zh: "希望感"
    },
    event: {
      en: "restores a path forward through renewed trust or possibility",
      zh: "通过重新出现的信任或可能性，恢复通往未来的路径"
    }
  },
  bittersweet: {
    labels: {
      en: "Bittersweet",
      zh: "苦乐参半"
    },
    event: {
      en: "grants the answer, but asks the protagonist to lose or leave something behind",
      zh: "给出答案，却要求主角失去或放下一样重要的东西"
    }
  },
  twist: {
    labels: {
      en: "Twist",
      zh: "反转"
    },
    event: {
      en: "reverses what the protagonist thought the clues meant",
      zh: "在最后一幕反转主角此前对线索的理解"
    }
  },
  ambiguous: {
    labels: {
      en: "Ambiguous",
      zh: "开放式"
    },
    event: {
      en: "withholds final certainty and leaves a decisive question unresolved",
      zh: "保留关键的不确定性，让决定性问题不被完全封口"
    }
  }
};

function parseKeywords(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function hashString(value) {
  return value.split("").reduce((hash, character) => hash + character.charCodeAt(0), 0);
}

function pickBySeed(list, seed) {
  return list[hashString(seed) % list.length];
}

function rotate(list, offset) {
  return list.map((_, index) => list[(index + offset) % list.length]);
}

function normalizeTheme(value) {
  return value.replace(/^(a|an|the)\s+/i, "").trim();
}

function toTitleCase(value) {
  return value
    .split(" ")
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    .join(" ");
}

function classifyKeyword(term) {
  const normalized = term.toLowerCase();

  if (categoryKeywords.character.some((token) => normalized.includes(token))) {
    return "character";
  }

  if (categoryKeywords.place.some((token) => normalized.includes(token))) {
    return "place";
  }

  if (categoryKeywords.abstract.some((token) => normalized.includes(token))) {
    return "abstract";
  }

  return "object";
}

function detectGenreScores(request) {
  const text = `${request.theme} ${request.keywords}`.toLowerCase();
  const scores = Object.fromEntries(Object.keys(genreProfiles).map((key) => [key, 1]));

  Object.entries(genreProfiles).forEach(([genreKey, profile]) => {
    profile.cues.forEach((cue) => {
      if (text.includes(cue)) {
        scores[genreKey] += 3;
      }
    });
  });

  if (request.style === "cozy") {
    scores.family += 3;
    scores.youth += 1;
  }

  if (request.style === "noir") {
    scores.mystery += 4;
  }

  if (request.style === "mythic") {
    scores.fantasy += 4;
    scores.adventure += 1;
  }

  if (request.style === "whimsical") {
    scores.fantasy += 2;
    scores.youth += 1;
  }

  if (request.ending === "twist") {
    scores.mystery += 2;
  }

  if (request.ending === "hopeful") {
    scores.family += 1;
    scores.adventure += 1;
  }

  if (request.ending === "bittersweet") {
    scores.youth += 2;
  }

  return scores;
}

function routeGenre(request) {
  const scores = detectGenreScores(request);
  const ranked = Object.entries(scores).sort((left, right) => right[1] - left[1]);
  const [genreKey, topScore] = ranked[0];
  const secondScore = ranked[1]?.[1] ?? 0;

  return {
    key: genreKey,
    profile: genreProfiles[genreKey],
    confidence: Math.min(98, 74 + topScore * 4 + Math.max(0, topScore - secondScore) * 3)
  };
}

function chooseSkeleton(genreKey, request, seed) {
  const candidates = genreProfiles[genreKey].skeletons;
  const scores = Object.fromEntries(candidates.map((key) => [key, 1]));

  if (genreKey === "family") {
    scores.relationship_repair += 2;
  }

  if (genreKey === "mystery") {
    scores.secret_reveal += 3;
  }

  if (genreKey === "adventure") {
    scores.mission_progress += 2;
  }

  if (genreKey === "fantasy") {
    scores.fate_choice += 2;
  }

  if (request.style === "cozy" && scores.relationship_repair) {
    scores.relationship_repair += 2;
  }

  if (request.style === "noir" && scores.secret_reveal) {
    scores.secret_reveal += 3;
  }

  if (request.style === "cinematic" && scores.mission_progress) {
    scores.mission_progress += 1;
  }

  if (request.style === "mythic" && scores.fate_choice) {
    scores.fate_choice += 3;
  }

  if (request.ending === "twist" && scores.secret_reveal) {
    scores.secret_reveal += 3;
  }

  if (request.ending === "hopeful" && scores.relationship_repair) {
    scores.relationship_repair += 1;
  }

  if (request.length === "extended" && scores.mission_progress) {
    scores.mission_progress += 1;
  }

  const ranked = Object.entries(scores).sort((left, right) => {
    if (right[1] !== left[1]) {
      return right[1] - left[1];
    }

    return hashString(`${seed}-${left[0]}`) - hashString(`${seed}-${right[0]}`);
  });

  return ranked[0][0];
}

function assignKeywordRoles(keywords, skeletonKey, seed) {
  const skeleton = skeletonProfiles[skeletonKey];
  const palette = pickBySeed(skeleton.rolePalettes, `${seed}-palette`);
  const rotated = rotate(palette, hashString(`${seed}-rotation`) % palette.length);
  const remainingRoles = [...rotated];

  return keywords.map((term) => {
    const category = classifyKeyword(term);
    const normalized = term.toLowerCase();
    const scoredRoles = remainingRoles
      .map((roleKey, index) => {
        let score = roleDefinitions[roleKey].categories.includes(category) ? 2 : 0;

        if (roleHints[roleKey]?.some((token) => normalized.includes(token))) {
          score += 3;
        }

        return {
          roleKey,
          index,
          score
        };
      })
      .sort((left, right) => right.score - left.score || left.index - right.index);

    const matchIndex = scoredRoles[0]?.index ?? 0;
    const roleKey = matchIndex >= 0 ? remainingRoles.splice(matchIndex, 1)[0] : remainingRoles.shift();
    const role = roleDefinitions[roleKey];

    return {
      term,
      category,
      roleKey,
      labels: role.labels
    };
  });
}

function buildBaseSource(request) {
  const normalizedKeywords = parseKeywords(request.keywords);
  const keywords = fallbackKeywords.map((keyword, index) => normalizedKeywords[index] ?? keyword);
  const seed = `${request.theme}-${request.keywords}-${request.style}-${request.length}-${request.ending}`;
  const genreRoute = routeGenre(request);
  const skeletonKey = chooseSkeleton(genreRoute.key, request, seed);
  const styleControl = styleControls[request.style];
  const lengthPlan = lengthPlans[request.length];
  const endingPlan = endingPlans[request.ending];
  const protagonistName = protagonistNames[hashString(seed) % protagonistNames.length];
  const protagonistRole = pickBySeed(genreRoute.profile.protagonistPool, `${seed}-protagonist`);
  const counterpart = pickBySeed(genreRoute.profile.counterpartPool, `${seed}-counterpart`);
  const setting = pickBySeed(genreRoute.profile.settingPool, `${seed}-setting`);
  const keywordAssignments = assignKeywordRoles(keywords, skeletonKey, seed);

  return {
    seed,
    theme: request.theme,
    titleBase: toTitleCase(normalizeTheme(request.theme)),
    genre: {
      key: genreRoute.key,
      labels: genreRoute.profile.labels
    },
    skeleton: {
      key: skeletonKey,
      labels: skeletonProfiles[skeletonKey].labels
    },
    style: {
      key: request.style,
      labels: styleControl.labels
    },
    length: {
      key: request.length,
      labels: lengthPlan.labels
    },
    ending: {
      key: request.ending,
      labels: endingPlan.labels
    },
    routeConfidence: genreRoute.confidence,
    protagonist: {
      name: protagonistName,
      role: protagonistRole
    },
    counterpart,
    setting,
    styleControl,
    lengthPlan,
    endingPlan,
    keywordAssignments
  };
}

function findAssignment(source, roleKeys) {
  return source.keywordAssignments.find((assignment) => roleKeys.includes(assignment.roleKey));
}

function getStructuralAssignments(source) {
  if (source.skeleton.key === "relationship_repair") {
    return {
      trigger: findAssignment(source, ["keepsake", "routine_task"]),
      bridge: findAssignment(source, ["shared_place", "meeting_place"]),
      resolution: findAssignment(source, ["healing_gesture", "withheld_truth"])
    };
  }

  if (source.skeleton.key === "misunderstanding_clearance") {
    return {
      trigger: findAssignment(source, ["rumor_seed", "witness_detail"]),
      bridge: findAssignment(source, ["shared_event", "gathering_place"]),
      resolution: findAssignment(source, ["clarifying_message", "apology_token"])
    };
  }

  if (source.skeleton.key === "secret_reveal") {
    return {
      trigger: findAssignment(source, ["clue", "false_lead"]),
      bridge: findAssignment(source, ["hidden_place", "missing_record"]),
      resolution: findAssignment(source, ["secret_truth", "revelation"])
    };
  }

  if (source.skeleton.key === "mission_progress") {
    return {
      trigger: findAssignment(source, ["goal_marker", "destination"]),
      bridge: findAssignment(source, ["ally_or_tool", "guide_or_resource"]),
      resolution: findAssignment(source, ["obstacle", "final_gate"])
    };
  }

  return {
    trigger: findAssignment(source, ["omen", "strange_rule"]),
    bridge: findAssignment(source, ["guardian", "relic"]),
    resolution: findAssignment(source, ["price_of_choice", "sacrifice"])
  };
}

function buildScenarioDetails(source) {
  const structural = getStructuralAssignments(source);
  const triggerTerm = structural.trigger.term;
  const bridgeTerm = structural.bridge.term;
  const resolutionTerm = structural.resolution.term;

  if (source.skeleton.key === "relationship_repair") {
    return {
      objective: {
        en: `repair a strained bond with ${source.counterpart.en} before the chance around "${bridgeTerm}" disappears`,
        zh: `赶在“${bridgeTerm}”带来的机会彻底消失前，修补和${source.counterpart.zh}之间已经绷紧的关系`
      },
      conflict: {
        en: `${source.protagonist.name} has let silence harden after the trouble inside "${source.theme}", and "${triggerTerm}" keeps reopening what was never discussed.`,
        zh: `${source.protagonist.name}在“${source.theme}”带来的麻烦之后，让沉默慢慢变硬，而“${triggerTerm}”一次次把那些从没说开的东西重新掀开`
      },
      stakes: {
        en: `If ${source.protagonist.name} misses this opening, the relationship may settle into permanent politeness instead of repair.`,
        zh: `如果${source.protagonist.name}错过这次机会，这段关系很可能会停留在永久的客气里，而不是回到真正的修复`
      },
      revelation: {
        en: `"${resolutionTerm}" becomes the thing that turns apology into action.`,
        zh: `“${resolutionTerm}”会成为把道歉真正推成行动的那个关键点`
      }
    };
  }

  if (source.skeleton.key === "misunderstanding_clearance") {
    return {
      objective: {
        en: `clear a misunderstanding with ${source.counterpart.en} before "${bridgeTerm}" fixes the wrong story in place`,
        zh: `赶在“${bridgeTerm}”把错误理解彻底钉死之前，和${source.counterpart.zh}说清那场误会`
      },
      conflict: {
        en: `Inside "${source.theme}", ${source.protagonist.name} and ${source.counterpart.en} have each been reading "${triggerTerm}" in the wrong way.`,
        zh: `围绕“${source.theme}”这件事，${source.protagonist.name}和${source.counterpart.zh}都把“${triggerTerm}”理解成了错误的方向`
      },
      stakes: {
        en: `If the truth arrives too late, the relationship will change shape around a lie neither side meant to keep.`,
        zh: `如果真相来得太晚，这段关系就会围绕一场谁都没想长期保留的误会重新定型`
      },
      revelation: {
        en: `"${resolutionTerm}" provides the piece of context that neither side could invent alone.`,
        zh: `“${resolutionTerm}”会带来双方谁都无法独自拼出的那块关键背景`
      }
    };
  }

  if (source.skeleton.key === "secret_reveal") {
    return {
      objective: {
        en: `discover why "${triggerTerm}" and "${bridgeTerm}" keep pointing toward the wrong version of the truth`,
        zh: `查清为什么“${triggerTerm}”和“${bridgeTerm}”总把人引向那个看似正确、实际上错误的真相版本`
      },
      conflict: {
        en: `The trouble inside "${source.theme}" looks solved on paper, but ${source.protagonist.name} keeps finding details that do not belong together.`,
        zh: `围绕“${source.theme}”的麻烦在纸面上像是已经结束了，但${source.protagonist.name}不断发现彼此对不上的细节`
      },
      stakes: {
        en: `If ${source.protagonist.name} stops too early, the hidden story will stay safely buried behind official certainty.`,
        zh: `如果${source.protagonist.name}在这里停下，真正被藏起来的故事就会继续躲在看似官方的确定性后面`
      },
      revelation: {
        en: `"${resolutionTerm}" is the final proof that rearranges motive, blame, and memory at once.`,
        zh: `“${resolutionTerm}”会成为重新排列动机、责任和记忆的最终证据`
      }
    };
  }

  if (source.skeleton.key === "mission_progress") {
    return {
      objective: {
        en: `push through "${source.theme}" and reach "${triggerTerm}" before "${resolutionTerm}" closes the route`,
        zh: `穿过“${source.theme}”带来的困局，在“${resolutionTerm}”彻底封死道路前抵达“${triggerTerm}”`
      },
      conflict: {
        en: `${source.protagonist.name} cannot complete the mission alone, but trusting ${source.counterpart.en} means taking on the risk hidden inside "${bridgeTerm}".`,
        zh: `${source.protagonist.name}没法独自完成这次任务，但要信任${source.counterpart.zh}，就必须把“${bridgeTerm}”里藏着的风险一起扛上`
      },
      stakes: {
        en: `Failure would cost more than the mission itself; it would confirm the fear that ${source.protagonist.name} is not ready to lead or return.`,
        zh: `失败失去的不只是任务本身，还会坐实${source.protagonist.name}最害怕的那件事：自己其实还没有准备好带人前进或把人带回`
      },
      revelation: {
        en: `"${resolutionTerm}" becomes the final barrier that forces the mission to turn into a test of character.`,
        zh: `“${resolutionTerm}”会成为最后的门槛，让任务从单纯抵达目标变成对人本身的考验`
      }
    };
  }

  return {
    objective: {
      en: `decide whether to obey the rule inside "${source.theme}" once "${triggerTerm}" and "${bridgeTerm}" make the cost impossible to ignore`,
      zh: `当“${triggerTerm}”和“${bridgeTerm}”把代价摆到眼前时，决定是否接受“${source.theme}”背后的那条规则`
    },
    conflict: {
      en: `${source.protagonist.name} can protect one thing only by surrendering another, and "${resolutionTerm}" makes the choice visible.`,
      zh: `${source.protagonist.name}只能靠放弃一部分东西来保住另一部分，而“${resolutionTerm}”会把这个选择彻底照亮`
    },
    stakes: {
      en: `What is chosen now will reshape not just the night, but the rule the next person must inherit.`,
      zh: `这次选择改动的不只是今夜，还会改变下一个人必须继承的那条规则`
    },
    revelation: {
      en: `"${resolutionTerm}" marks the threshold where wish, duty, and cost stop pretending to be separate.`,
      zh: `“${resolutionTerm}”会标出那道门槛，让愿望、责任和代价不再假装彼此分开`
    }
  };
}

function buildGenreDynamics(source) {
  const structural = getStructuralAssignments(source);
  const triggerTerm = structural.trigger.term;
  const bridgeTerm = structural.bridge.term;
  const resolutionTerm = structural.resolution.term;

  if (source.genre.key === "family") {
    return {
      conflictType: {
        en: "relationship strain bound to a concrete household task",
        zh: "绑定在具体家庭事务上的关系张力"
      },
      progressionMode: {
        en: "shared work, interrupted conversation, and visible changes in the room",
        zh: "共同劳作、被打断的对话，以及房间里看得见的变化"
      },
      actionNode: {
        en: `${source.protagonist.name} carries "${triggerTerm}" into ${source.setting.en} and starts working through "${bridgeTerm}" in front of ${source.counterpart.en}, forcing the conversation to happen inside a real task.`,
        zh: `${source.protagonist.name}把“${triggerTerm}”带进${source.setting.zh}，当着${source.counterpart.zh}的面开始处理“${bridgeTerm}”，逼得那场谈话只能在一件真实事务中发生。`
      },
      externalChange: {
        en: `The room changes around them: lights come on, furniture shifts, or the place begins functioning differently because the task is finally being done.`,
        zh: `空间本身开始改变：灯被点亮，桌椅被重新挪开，或者这个地方因为那件事终于被做起来而重新运转。`
      },
      endingMechanism: {
        en: "returns the story to a changed version of everyday life",
        zh: "把故事送回一个已经被改动过的日常秩序"
      }
    };
  }

  if (source.genre.key === "youth") {
    return {
      conflictType: {
        en: "irreversible time pressure tied to a last chance",
        zh: "绑定在最后一次机会上的不可逆时间压力"
      },
      progressionMode: {
        en: "countdown, movement toward a meeting point, and a threshold that cannot be crossed twice",
        zh: "倒计时、奔赴某个会合点，以及只能跨过一次的门槛"
      },
      actionNode: {
        en: `${source.protagonist.name} runs for "${bridgeTerm}" with "${triggerTerm}" before the season closes, trying to use one concrete act to stop the ending from becoming silent.`,
        zh: `${source.protagonist.name}带着“${triggerTerm}”奔向“${bridgeTerm}”，想赶在这个季节真正结束前，用一次具体行动阻止结尾只剩沉默。`
      },
      externalChange: {
        en: `Time crosses a visible threshold: rehearsal begins, the bus departs, the lights cut over, or the last public moment of the season is no longer waiting.`,
        zh: `时间越过了一道看得见的门槛：排练开始、巴士离站、灯光切换，或者这个季节最后一次公开时刻不再继续等待。`
      },
      endingMechanism: {
        en: "marks the stage of life as over, even if the feeling continues afterward",
        zh: "明确宣告这段人生阶段结束，即使情绪仍会延续下去"
      }
    };
  }

  if (source.genre.key === "mystery") {
    return {
      conflictType: {
        en: "information asymmetry driven by evidence conflict",
        zh: "由证据冲突驱动的信息差"
      },
      progressionMode: {
        en: "inspection, comparison, pursuit, and controlled revelation",
        zh: "检查、比对、追踪和控制式揭示"
      },
      actionNode: {
        en: `${source.protagonist.name} opens, searches, or breaks into "${bridgeTerm}" and tests it against "${triggerTerm}", refusing to trust the official version without direct proof.`,
        zh: `${source.protagonist.name}打开、搜查或强行进入“${bridgeTerm}”，再把它和“${triggerTerm}”放在一起验证，拒绝在没有直接证据前相信官方说法。`
      },
      externalChange: {
        en: `The scene changes materially: a drawer opens, a record is exposed, a witness flees, or the false story can no longer control the room.`,
        zh: `现场发生实质变化：抽屉被打开、记录被翻出、证人逃离，或者那个假故事再也压不住房间里的局势。`
      },
      endingMechanism: {
        en: "reorders what the clues meant and who had control of the truth",
        zh: "重新排列线索意义，以及究竟是谁控制了真相"
      }
    };
  }

  if (source.genre.key === "adventure") {
    return {
      conflictType: {
        en: "external mission pressure shaped by route, risk, and obstacle",
        zh: "由路线、风险和阻碍构成的外部任务压力"
      },
      progressionMode: {
        en: "departure, traversal, setback, regrouping, and final push",
        zh: "出发、穿越、受挫、重整和最后冲刺"
      },
      actionNode: {
        en: `${source.protagonist.name} uses "${bridgeTerm}" to push toward "${triggerTerm}", fully aware that "${resolutionTerm}" may close the route before the team can get through.`,
        zh: `${source.protagonist.name}借助“${bridgeTerm}”向“${triggerTerm}”推进，同时清楚“${resolutionTerm}”随时可能把路彻底封死。`
      },
      externalChange: {
        en: `The world answers the action: a gate opens, a bridge snaps, a storm turns, or the safe path disappears behind them.`,
        zh: `世界会对行动作出回应：门被打开、桥索断裂、风暴转向，或者安全路线在他们身后消失。`
      },
      endingMechanism: {
        en: "defines success or failure through the state of the mission and what it cost",
        zh: "通过任务的成败状态以及为此付出的代价来定义结尾"
      }
    };
  }

  return {
    conflictType: {
      en: "rule-bound conflict where cost becomes visible in the world",
      zh: "规则束缚型冲突，且代价会直接显现在世界中"
    },
    progressionMode: {
      en: "rule trigger, ritual action, threshold test, and world response",
      zh: "触发规则、执行仪式、跨越门槛，以及世界的直接回应"
    },
    actionNode: {
      en: `${source.protagonist.name} invokes the rule tied to "${triggerTerm}" through "${bridgeTerm}", knowing that "${resolutionTerm}" may demand an irreversible price.`,
      zh: `${source.protagonist.name}借由“${bridgeTerm}”触发和“${triggerTerm}”有关的规则，同时明白“${resolutionTerm}”可能要求一个不可逆的代价。`
    },
    externalChange: {
      en: `The rule manifests outwardly: lanterns ignite, the river changes course, shadows reorganize, or a threshold opens where none existed before.`,
      zh: `规则会向外显形：灯火被点亮、河道改向、阴影重排，或者一扇原本不存在的门槛被打开。`
    },
    endingMechanism: {
      en: "settles who will carry the rule, the price, or the altered world forward",
      zh: "决定由谁把这条规则、代价或被改变过的世界继续带下去"
    }
  };
}

function buildSourcePackage(request) {
  const source = buildBaseSource(request);
  const details = buildScenarioDetails(source);
  const dynamics = buildGenreDynamics({
    ...source,
    ...details
  });

  return {
    ...source,
    ...details,
    ...dynamics
  };
}

function buildEnglishOutline(source) {
  const beats = [];

  if (source.genre.key === "family") {
    beats.push(
      `${source.protagonist.name} returns to ${source.setting.en}, where the unresolved strain with ${source.counterpart.en} is already waiting in plain sight.`,
      source.actionNode.en
    );

    if (source.length.key === "extended") {
      beats.push(
        `${source.styleControl.middle.en} A second household obligation interrupts the first attempt and makes keeping the peace more work than telling the truth.`
      );
    }

    beats.push(`${source.externalChange.en}`);
  } else if (source.genre.key === "youth") {
    beats.push(
      `${source.protagonist.name} enters ${source.setting.en} with the clear knowledge that the current stage of life is about to end and will not repeat.`,
      source.actionNode.en
    );

    if (source.length.key === "extended") {
      beats.push(
        `${source.styleControl.middle.en} A delay, detour, or missed timing forces ${source.protagonist.name} to decide what can still be saved before the window closes.`
      );
    }

    beats.push(`${source.externalChange.en}`);
  } else if (source.genre.key === "mystery") {
    beats.push(
      `${source.protagonist.name} identifies a mismatch in the official story around ${source.theme.toLowerCase()}, and chooses not to let it pass as coincidence.`,
      source.actionNode.en
    );

    if (source.length.key === "extended") {
      beats.push(
        `${source.styleControl.middle.en} A misleading lead redirects blame long enough to raise the cost of continuing the investigation.`
      );
    }

    beats.push(`${source.externalChange.en}`);
  } else if (source.genre.key === "adventure") {
    beats.push(
      `${source.protagonist.name} enters ${source.setting.en} with a concrete objective and no safe way to postpone it.`,
      source.actionNode.en
    );

    if (source.length.key === "extended") {
      beats.push(
        `${source.styleControl.middle.en} A midpoint failure forces regrouping, changes the plan, and raises the mission cost in public view.`
      );
    }

    beats.push(`${source.externalChange.en}`);
  } else {
    beats.push(
      `${source.protagonist.name} discovers that ${source.theme.toLowerCase()} is governed by a rule that cannot stay theoretical for long.`,
      source.actionNode.en
    );

    if (source.length.key === "extended") {
      beats.push(
        `${source.styleControl.middle.en} A threshold test shows what the rule demands before anyone gets to leave unchanged.`
      );
    }

    beats.push(`${source.externalChange.en}`);
  }

  beats.push(`${source.revelation.en} The ending ${source.endingMechanism.en}.`);

  if (source.length.key === "flash") {
    return [beats[0], beats[1], beats[beats.length - 1]];
  }

  return beats;
}

function buildChineseOutline(source) {
  const beats = [];

  if (source.genre.key === "family") {
    beats.push(
      `${source.protagonist.name}回到${source.setting.zh}时，和${source.counterpart.zh}之间没处理完的关系张力已经摆在明面上。`,
      source.actionNode.zh
    );

    if (source.length.key === "extended") {
      beats.push(`${source.styleControl.middle.zh} 第二层家务或照料责任打断第一次尝试，也让继续装作没事变得比说实话更费力。`);
    }

    beats.push(`${source.externalChange.zh}`);
  } else if (source.genre.key === "youth") {
    beats.push(
      `${source.protagonist.name}走进${source.setting.zh}时，很清楚这一阶段的人生马上就会结束，而且不会重来。`,
      source.actionNode.zh
    );

    if (source.length.key === "extended") {
      beats.push(`${source.styleControl.middle.zh} 一次耽误、绕路或错失时机迫使${source.protagonist.name}决定，在门槛关闭前究竟还要保住什么。`);
    }

    beats.push(`${source.externalChange.zh}`);
  } else if (source.genre.key === "mystery") {
    beats.push(
      `${source.protagonist.name}发现围绕“${source.theme}”的官方说法里有一个对不上的缺口，并决定不把它当成巧合。`,
      source.actionNode.zh
    );

    if (source.length.key === "extended") {
      beats.push(`${source.styleControl.middle.zh} 一条误导线索会短暂把怀疑引向错误方向，并抬高继续追查的代价。`);
    }

    beats.push(`${source.externalChange.zh}`);
  } else if (source.genre.key === "adventure") {
    beats.push(
      `${source.protagonist.name}走进${source.setting.zh}时，面对的是一个不能再拖延的外部目标。`,
      source.actionNode.zh
    );

    if (source.length.key === "extended") {
      beats.push(`${source.styleControl.middle.zh} 中途的一次失败会迫使队伍重整计划，也让任务成本突然变得肉眼可见。`);
    }

    beats.push(`${source.externalChange.zh}`);
  } else {
    beats.push(
      `${source.protagonist.name}发现“${source.theme}”背后有一条不可能只停留在解释层面的规则。`,
      source.actionNode.zh
    );

    if (source.length.key === "extended") {
      beats.push(`${source.styleControl.middle.zh} 一场门槛试炼会让真正必须交出去的东西彻底现形。`);
    }

    beats.push(`${source.externalChange.zh}`);
  }

  beats.push(`${source.revelation.zh} 结尾会${source.endingMechanism.zh}。`);

  if (source.length.key === "flash") {
    return [beats[0], beats[1], beats[beats.length - 1]];
  }

  return beats;
}

function buildEnglishEndingBeat(source) {
  if (source.ending.key === "hopeful") {
    return `The last beat ${source.endingPlan.event.en}, so ${source.protagonist.name} leaves the scene with repair still incomplete but finally possible.`;
  }

  if (source.ending.key === "twist") {
    return `The final beat ${source.endingPlan.event.en}, revealing that the meaning of the whole pursuit has been wrong from the start.`;
  }

  if (source.ending.key === "ambiguous") {
    return `The closing beat ${source.endingPlan.event.en}, leaving ${source.protagonist.name} with a change that is real even if the answer is not sealed.`;
  }

  return `The ending ${source.endingPlan.event.en}, so ${source.protagonist.name} earns the truth while surrendering one part of what made the search matter.`;
}

function buildChineseEndingBeat(source) {
  if (source.ending.key === "hopeful") {
    return `最后一拍会${source.endingPlan.event.zh}，让${source.protagonist.name}带着尚未完成却终于可以继续的修复走出故事。`;
  }

  if (source.ending.key === "twist") {
    return `最后一拍会${source.endingPlan.event.zh}，把整场追索真正的意义重新翻过来。`;
  }

  if (source.ending.key === "ambiguous") {
    return `收尾会${source.endingPlan.event.zh}，让${source.protagonist.name}虽然没有得到封口答案，却无法否认这场变化已经发生。`;
  }

  return `结尾会${source.endingPlan.event.zh}，让${source.protagonist.name}得到真相的同时，也必须放下一部分让这次追索成立的东西。`;
}

function buildEnglishStory(source) {
  const structural = getStructuralAssignments(source);
  const triggerTerm = structural.trigger.term;
  const bridgeTerm = structural.bridge.term;
  const resolutionTerm = structural.resolution.term;
  const paragraphs = [
    `${source.protagonist.name}, ${source.protagonist.role.en}, enters ${source.setting.en} with a story-shaped problem that can no longer stay private. ${source.objective.en.charAt(0).toUpperCase() + source.objective.en.slice(1)}. ${source.styleControl.intro.en}`,
    `${source.conflict.en} ${source.actionNode.en} ${source.externalChange.en}`
  ];

  if (source.length.key === "extended") {
    paragraphs.push(
      `${source.lengthPlan.structuralNote.en.charAt(0).toUpperCase() + source.lengthPlan.structuralNote.en.slice(1)}. ${source.styleControl.middle.en} ${source.protagonist.name} cannot continue by reflection alone and must change method in response to the new external state.`
    );
  }

  if (source.genre.key === "mystery") {
    paragraphs.push(
      `${source.protagonist.name} keeps the investigation moving by cross-checking "${triggerTerm}" against "${bridgeTerm}" until the official story visibly breaks apart. ${source.stakes.en} "${resolutionTerm}" becomes the evidence that forces the hidden motive into daylight.`
    );
  } else if (source.genre.key === "adventure") {
    paragraphs.push(
      `The push toward "${triggerTerm}" turns into a physical test of route, nerve, and teamwork. ${source.stakes.en} When "${resolutionTerm}" blocks the last easy answer, ${source.protagonist.name} must either commit to the harder move or lose the mission in public view.`
    );
  } else if (source.genre.key === "fantasy") {
    paragraphs.push(
      `${source.protagonist.name} tests the rule through "${bridgeTerm}" and watches the setting itself respond. ${source.stakes.en} "${resolutionTerm}" marks the exact point where duty stops being symbolic and starts costing something real.`
    );
  } else if (source.genre.key === "youth") {
    paragraphs.push(
      `${source.protagonist.name} does not get infinite time to decide. ${source.stakes.en} "${bridgeTerm}" becomes the meeting point where action either happens before the season closes, or not at all.`
    );
  } else {
    paragraphs.push(
      `${source.revelation.en} ${source.stakes.en} In that moment, "${resolutionTerm}" stops being a detail and becomes the concrete move that can still alter what happens next.`
    );
  }

  if (source.ending.key === "hopeful") {
    paragraphs.push(
      `The final scene ${source.endingPlan.event.en}. Because ${source.protagonist.name} acted instead of only reflecting, the world on the other side of the scene is measurably different. ${source.styleControl.close.en}`
    );
  } else if (source.ending.key === "twist") {
    paragraphs.push(
      `Then the whole pattern reverses. The last revelation shows that "${resolutionTerm}" has been misread from the beginning, and the external facts now point to a different target, culprit, or purpose than anyone expected. ${source.styleControl.close.en}`
    );
  } else if (source.ending.key === "ambiguous") {
    paragraphs.push(
      `The closing scene ${source.endingPlan.event.en}. ${source.protagonist.name} leaves with evidence of change but not a locked answer, and the unresolved edge lies in what the world now allows or withholds, not only in private feeling. ${source.styleControl.close.en}`
    );
  } else {
    paragraphs.push(
      `When the answer finally arrives, it costs exactly what ${source.protagonist.name} had hoped to keep. The last scene ${source.endingPlan.event.en}, letting the truth stand while a visible piece of the old arrangement is left behind. ${source.styleControl.close.en}`
    );
  }

  if (source.length.key === "flash") {
    return [paragraphs[0], `${paragraphs[1]} ${paragraphs[2]}`, paragraphs[paragraphs.length - 1]];
  }

  return paragraphs;
}

function buildChineseStory(source) {
  const structural = getStructuralAssignments(source);
  const triggerTerm = structural.trigger.term;
  const bridgeTerm = structural.bridge.term;
  const resolutionTerm = structural.resolution.term;
  const paragraphs = [
    `${source.protagonist.name}，${source.protagonist.role.zh}，走进${source.setting.zh}时，面对的是一个再也不能只藏在心里的问题。${source.objective.zh.charAt(0).toUpperCase() + source.objective.zh.slice(1)}。${source.styleControl.intro.zh}`,
    `${source.conflict.zh} ${source.actionNode.zh} ${source.externalChange.zh}`
  ];

  if (source.length.key === "extended") {
    paragraphs.push(
      `${source.lengthPlan.structuralNote.zh.charAt(0).toUpperCase() + source.lengthPlan.structuralNote.zh.slice(1)}。${source.styleControl.middle.zh} 在这段更完整的中段推进里，${source.protagonist.name}不能只靠想明白，而必须根据新的外部局面调整做法。`
    );
  }

  if (source.genre.key === "mystery") {
    paragraphs.push(
      `${source.protagonist.name}继续把“${triggerTerm}”和“${bridgeTerm}”放在一起追查，直到原本看似完整的说法真的开始从边缘处松开。${source.stakes.zh} 而“${resolutionTerm}”最终成了把隐藏动机直接敲出来的证据。`
    );
  } else if (source.genre.key === "adventure") {
    paragraphs.push(
      `通往“${triggerTerm}”的路很快从抵达问题变成了对路线、胆量和配合的考验。${source.stakes.zh} 当“${resolutionTerm}”挡住最后那条最轻松的解法时，${source.protagonist.name}必须决定，要不要为更难的那一步继续付价。`
    );
  } else if (source.genre.key === "fantasy") {
    paragraphs.push(
      `${source.protagonist.name}开始借由“${bridgeTerm}”测试那条规则，并眼看着空间本身发生回应。${source.stakes.zh} “${resolutionTerm}”会把责任、愿望和代价压到同一个点上。`
    );
  } else if (source.genre.key === "youth") {
    paragraphs.push(
      `${source.protagonist.name}没有无限时间可以犹豫。${source.stakes.zh} “${bridgeTerm}”成了那处必须在门槛关闭前抵达的地方，否则这一次就会永远变成“来不及”。`
    );
  } else {
    paragraphs.push(
      `${source.revelation.zh} ${source.stakes.zh} 到了这一刻，“${resolutionTerm}”不再只是一个细节，而成了还能改动后续局面的那一下具体动作。`
    );
  }

  if (source.ending.key === "hopeful") {
    paragraphs.push(
      `最后一幕${source.endingPlan.event.zh}。因为${source.protagonist.name}真的去做了某件事，场景另一边的世界状态已经被改动，而不只是心情发生了变化。${source.styleControl.close.zh}`
    );
  } else if (source.ending.key === "twist") {
    paragraphs.push(
      `可就在最后，整个模式忽然翻了个面。“${resolutionTerm}”从一开始就被理解错了，而被保护、被怀疑、或者真正掌控局势的人，也完全不是所有人以为的那个。${source.styleControl.close.zh}`
    );
  } else if (source.ending.key === "ambiguous") {
    paragraphs.push(
      `收尾时${source.endingPlan.event.zh}。${source.protagonist.name}带着已经发生的改变离开，却没有得到一个能把一切钉死的答案，而没有封口的是外部局面将如何继续，而不只是私人感受。${source.styleControl.close.zh}`
    );
  } else {
    paragraphs.push(
      `等答案终于到来，它恰好也带走了${source.protagonist.name}最想留下的那部分东西。最后一幕${source.endingPlan.event.zh}，让真相站稳了脚，也让旧秩序里某个看得见的部分安静退场。${source.styleControl.close.zh}`
    );
  }

  if (source.length.key === "flash") {
    return [paragraphs[0], `${paragraphs[1]} ${paragraphs[2]}`, paragraphs[paragraphs.length - 1]];
  }

  return paragraphs;
}

function buildTitle(source, locale) {
  if (locale === "zh") {
    return `关于「${source.titleBase}」的故事`;
  }

  return source.titleBase;
}

function buildSubtitle(source, locale) {
  if (locale === "zh") {
    return `${source.genre.labels.zh} · ${source.style.labels.zh} · ${source.length.labels.zh} · ${source.ending.labels.zh}`;
  }

  return `${source.genre.labels.en} · ${source.style.labels.en} · ${source.length.labels.en} · ${source.ending.labels.en}`;
}

export function renderStoryPackage(source, locale = "en") {
  const outline = locale === "zh" ? buildChineseOutline(source) : buildEnglishOutline(source);
  const finalStory = locale === "zh" ? buildChineseStory(source) : buildEnglishStory(source);

  return {
    title: buildTitle(source, locale),
    subtitle: buildSubtitle(source, locale),
    outline,
    finalStory,
    meta: {
      keywords: source.keywordAssignments.map((assignment) => assignment.term),
      style: source.style.key,
      length: source.length.key,
      ending: source.ending.key,
      genre: source.genre.key
    }
  };
}

export function buildStorySource(request) {
  return buildSourcePackage(request);
}
