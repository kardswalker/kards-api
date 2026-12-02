# WebSocket API 协议与总览

<ApiBadge method="WS" /> 实时通信协议

KARDS 服务端除 REST HTTP 外，还通过 WebSocket 提供实时双向通信能力（具体连接地址与事件定义待补充）。

## 连接端点与握手

- **WebSocket URL**：`待补充`（例如 `wss://...`）
- **子协议 / Query 参数**：`待补充`
- **鉴权方式**：握手 Header / Query 参数 / 首帧鉴权（详见 [认证与鉴权](/guide/authentication)）

## 连接生命周期

```text
[Client]                                          [Server]
   | ---- 1. WebSocket Handshake (HTTPS Upgrade) ----> |
   | <--- 2. 101 Switching Protocols ----------------- |
   | ---- 3. Auth / Hello 帧 (若需首帧鉴权，TBD) -----> |
   | <--- 4. Session Ready / Ack (TBD) --------------- |
   | <=== 5. 双向业务消息 & Ping/Pong 心跳 ==========> |
   | ---- 6. Close Frame (1000) ---------------------> |
```

## 心跳与断线重连

::: info 待补充
以下参数需根据实测服务端超时策略补充：
- 心跳方式：WebSocket 控制帧 (`Ping` / `Pong`) 或应用层 JSON 心跳消息
- 心跳间隔与超时阈值（秒）
- 断线重连后的会话恢复（Resume）或状态全量同步机制
:::

通用重连建议：
1. 捕获连接断开或心跳超时事件后，使用带随机抖动的指数退避发起重连（例如 `1s -> 2s -> 4s -> 8s`，上限 `30s–60s`）。
2. 若收到明确表示凭证失效的关闭码（如 `1008` 或特定业务错误），应先刷新 Token 再尝试重连。

## 消息信封格式（占位）

::: info 待补充
实际帧格式可能是 JSON、带操作码的包装对象或二进制协议，以下为通用 JSON 信封占位结构：
:::

```json
{
  "op": "event_name",
  "seq": 1,
  "data": {}
}
```

## 事件目录索引（待补充）

### 客户端发送（Client -> Server）

| 事件 / 操作名 | 说明 | 状态 |
| :--- | :--- | :--- |
| `TBD` | 待补充 | `待补充` |

### 服务端推送（Server -> Client）

| 事件 / 操作名 | 说明 | 状态 |
| :--- | :--- | :--- |
| `TBD` | 待补充 | `待补充` |

## 编写新事件文档

新增 WebSocket 消息或事件说明时，可参考模板 [templates/websocket-event.md](https://github.com/kardswalker/kards-api/blob/main/templates/websocket-event.md)。
