# 数据模型

本页用于集中定义多个接口共用的公共对象、枚举与核心领域模型。

## 模型描述约定

- 使用 **TypeScript 接口** 风格展示字段类型，便于前后端与脚本开发者直观理解。
- 可选字段使用 `field?: type` 标注，允许为 `null` 的字段使用 `type | null` 标注。
- 未最终确认的字段会明确标注 `TBD`。

## 通用模型（占位）

### 错误响应模型 (`ApiError`)

::: info 待补充
以下结构为占位示例，具体字段名以服务端实际返回为准。
:::

```ts
export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}
```

### WebSocket 消息信封 (`WsEnvelope`)

```ts
export interface WsEnvelope<T = unknown> {
  op: string
  seq?: number
  data: T
}
```

## 核心领域模型规划

以下模块模型将在收集到对应接口响应样本后补充完整定义：

- **Player / Profile（玩家档案）**：`待补充`
- **Card（卡牌元数据）**：`待补充`
- **Deck（卡组结构）**：`待补充`
- **Match（对局记录与状态）**：`待补充`
- **LeaderboardEntry（排行榜条目）**：`待补充`
