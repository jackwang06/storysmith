# StorySmith

StorySmith 是一个面向 AI 短故事生成的产品原型。当前仓库采用 Harness Engineering 思路：先把产品交互、提示词接口、输入输出结构和控制层骨架搭好，再逐步接入真实模型能力。

## 当前范围

- Next.js + Tailwind CSS 首页原型
- 结构化输入面板：主题、关键词、风格、长度、结局倾向
- 服务端混合生成流程：生成中 -> 出结果
- 结果展示区：`Story Outline`、`Final Story`
- 阿里云百炼 `qwen3.6-plus` 正文生成 + 本地控制层 + 本地 fallback
- UI 保持中英文切换，中文正文改为按需翻译

## 目录

- `app/`: Next.js App Router 页面与全局样式
- `components/`: 页面组件和展示卡片
- `prompts/`: 未来接入模型时使用的提示词模板
- `schemas/`: 输入输出结构与选项定义
- `rules/`: 规则与评估实验代码
- `lib/`: 控制层、provider 封装、fallback 与本地化逻辑
- `docs/standards/`: 长期有效的工程与产品规范
- `docs/lessons/`: 错误、返工原因和待观察结论

## 本地运行

```bash
npm install
npm run dev
```

默认启动后访问 `http://localhost:3000`。

## 环境变量

复制 `.env.example` 为本地环境文件，并按需填写：

```bash
cp .env.example .env.local
```

至少支持这些变量：

```bash
QWEN_API_KEY=
STORY_PROVIDER=qwen
QWEN_MODEL=qwen3.6-plus
```

- `QWEN_API_KEY`: 服务端调用阿里云百炼 OpenAI 兼容接口使用
- `STORY_PROVIDER`: `qwen` 时优先调用百炼；改成 `local` 可强制只走本地生成
- `QWEN_MODEL`: 当前默认 `qwen3.6-plus`
- 默认北京区 Base URL：`https://dashscope.aliyuncs.com/compatible-mode/v1`
- 如需切到其他地域，可额外配置 `QWEN_BASE_URL`

## 当前架构

当前生成链路是：

```text
前端工作台 -> /api/story -> 本地控制层 -> qwen3.6-plus 正文生成
                                    └-> 本地 fallback 正文生成
中文切换 -> /api/story/translate -> 按需生成中文版本
```

其中：

- 本地控制层负责：输入标准化、题材路由、叙事骨架选择、关键词职能分配和 outline
- 百炼当前主要负责：英文 `Final Story` 正文质量
- 中文正文不再阻塞主请求；只有当用户主动触发翻译时，才会调用 `/api/story/translate`
- 如果没有 API key、provider 被关闭、或外部请求失败，会自动回退到本地 story engine，页面仍可完整演示
- `/api/story` 的返回 JSON 会包含 provider/debug 字段，方便确认这次是否真的调用到远程模型

## 当前哪些是 mock

- `Story Outline` 仍由本地控制层生成
- 中文 UI 文案仍由本地 translate 层派生
- 中文正文由按需翻译接口派生，不会在主请求里同步返回
- 没有 API key 时，`Final Story` 会自动回退到本地生成

## 下一步建议

1. 为按需翻译增加更明确的状态反馈与缓存策略。
2. 让 `/api/story` 增加更细的 provider 观测与失败分类。
3. 在不放弃本地控制层的前提下，继续优化 prompt 和评估规则。
