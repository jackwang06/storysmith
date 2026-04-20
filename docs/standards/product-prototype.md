# Product Prototype

## 产品定位

- `StorySmith` 是 AI 短故事生成工具原型，不是聊天机器人。
- 界面与交互应围绕“填写创作参数 -> 触发生成 -> 查看结构化结果”展开。

## 当前阶段优先级

- 先交付可运行、可演示、端到端完整的产品原型。
- 在真实模型接入前，可以使用 mock data，但必须清楚保留未来接入 `prompts/`、`schemas/`、`rules/`、`lib/` 的扩展位置。

## 前端实现基线

- Web 原型默认使用 Next.js App Router 与 Tailwind CSS，除非用户明确要求更换技术栈。
- 页面风格应更像产品工具工作台，而不是聊天对话框。
