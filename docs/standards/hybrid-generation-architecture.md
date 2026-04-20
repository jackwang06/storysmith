# Hybrid Generation Architecture

## 目标

- StorySmith 应采用“本地控制层 + 真实生成层 + fallback”的混合架构。
- 本地层负责可控性和稳定性，真实模型负责提升正文自然度、细节和语言表现。
- 没有 API key 或 provider 失败时，产品仍应可运行、可演示、可交付。

## 控制层职责

- 输入校验与标准化
- 题材路由
- 冲突建模
- 叙事骨架选择
- 关键词职能分配
- Outline 生成
- Fallback 生成
- 控制层给真实模型的输入应尽量偏“引导”而不是“代写”：
  - 可以定义方向、边界、风格、结局和关键约束
  - 不应把 scene-by-scene 的 prose 走向写死到让模型只剩改写模板

## 真实模型职责

- `Final Story` 英文正文生成
- 在既定 genre、outline、风格、结局倾向和关键词职能约束下，补足更自然的场景细节、动作衔接、人物措辞和 prose 质量

## 明确禁止

- 把所有生成都硬编码在本地模板里，然后持续堆模板来伪装正文质量提升。
- 让前端直接持有 provider API key，或直接从浏览器请求外部模型。
- 绕过本地控制层，直接把用户原始输入丢给模型生成整套结果。

## 服务端边界

- 外部模型调用必须通过 Next.js route handler 执行。
- route handler 必须读取服务端环境变量，而不是从客户端传入密钥。
- provider 配置应集中管理，避免模型名、开关和错误处理分散在组件里。

## 可观测性要求

- 真实模型接入必须返回可读的 provider/debug 信息，至少包括：
  - `selectedProvider`
  - `model`
  - `usedFallback`
  - `failureReason`
  - `hasApiKey`
  - `baseUrl`
- 失败信息应尽量结构化，至少补充：
  - `errorStatus`
  - `errorCode`
  - `errorType`
  - `errorName`
- 当远程返回为空时，开发日志应打印最小 completion 摘要，例如：
  - `responseId`
  - `choices.length`
  - `choices[0].message`
  - `Object.keys(completion)`
- 开发环境必须打印 provider 相关日志，至少包括：
  - 当前 provider
  - 当前 model
  - 是否检测到 API key
  - 使用的 base URL
  - 是否实际发起远程请求
  - 是否发生 fallback 及原因
- 日志中禁止打印完整 API key。
- fallback 不能是“静默成功”；即使页面仍然正常返回，也要让开发者能确认远程调用是否真的发生、是否真的成功。

## Fallback 设计

- 先运行本地控制层，得到 source story package 和 outline。
- 如果 provider 可用，则用 source package 驱动真实模型生成英文正文。
- 如果 provider 不可用、缺少 key、响应无效或调用失败，则自动回退到本地正文生成。
- fallback 不应让页面报错或中断主流程；用户仍应看到完整结果。

## Prompt 约束

- 发送给真实模型的输入至少包含：
  - 主题
  - 关键词
  - 风格
  - 长度
  - 结局倾向
  - genre / route
  - keyword roles
  - outline
- 提示词必须强调：
  - 输出自然故事正文，而不是系统说明或产品文案
  - 关键词要自然融入场景、动作和结果
  - 风格、长度、结局倾向要改变内容，不只是改变措辞
  - 必须包含具体动作、具体场景、具体结果
- 如果真实模型已接通但正文质量仍显模板化，应优先检查：
  - outline 是否过于僵硬
  - keyword roles 是否以机械方式强行落位
  - genre/route 是否在 prompt 里变成了硬模板
  - prompt 是否过度强调“满足结构”而弱化了自然叙事

## 双语边界

- 英文 story package 作为 source of truth。
- UI 文案可以独立保持双语切换，但故事内容的非 source 语言版本应作为派生层处理。
- 中文展示应从英文 source 或其结构化结果派生。
- 中英文切换属于展示层，不应重新实现一套独立的题材路由或模型控制逻辑。
- 当真实模型已经生成英文 `Final Story` 时，中文正文和中文 outline 应优先从这份英文结果派生，而不是再根据控制层 source 单独重写一版剧情。
- 非 source 语言的正文翻译默认不应阻塞主生成请求；若翻译会显著增加时延，应改为用户主动触发的按需翻译请求。

## Mock 阶段与真实阶段的关系

- Mock 阶段用于验证控制层、展示层和 fallback 链路。
- 当目标开始强调正文质量、自然度、细腻度时，应优先考虑接入真实模型，而不是继续增加大量本地 prose 模板。
