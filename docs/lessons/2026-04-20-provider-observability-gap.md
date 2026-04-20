# Provider Observability Gap

## 背景

- StorySmith 已经接入了“真实模型 + 本地 fallback”的混合生成架构。
- 页面仍然能稳定返回结果，但开发时出现过 `usedFallback: true` 和 `Connection error`。

## 错误表现

- 页面看起来像“已经接了模型”，但正文质量并没有明显变化。
- 因为 fallback 会正常出结果，开发者很难第一时间确认远程模型是否真的被调用成功。

## 根因

- provider 层缺少足够的可观测性。
- 返回结果和开发日志不能清楚说明：
  - 当前到底选中了哪个 provider
  - 有没有检测到 API key
  - 有没有真正发起远程请求
  - 为什么 fallback
  - 失败究竟属于 key、模型名、网络、权限还是返回结构问题

## 为什么之前规则没挡住

- 之前规则强调了混合架构和 fallback，但没有明确要求 provider/debug 字段和开发日志基线。

## 以后在哪个阶段检查

- 接入任何新 provider 时，先检查返回 JSON 是否包含 provider/debug 字段。
- 在开发环境中，先看日志是否能明确说明远程调用与 fallback 状态。
- 交付前，至少验证一次“有 key”与“无 key / 失败”两条路径。

## 下次先检查什么

- 先确认 provider、model 和 base URL 是否正确。
- 先确认 hasApiKey 是否为 `true`。
- 先确认失败时是否能看到结构化失败摘要：`status / code / type / name`，而不是只从页面效果猜测。
