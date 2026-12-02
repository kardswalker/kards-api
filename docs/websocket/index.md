# WebSocket API 协议与总览

<ApiBadge method="WS" /> 实时通信协议

KARDS 服务端除 RESTful HTTP 外，还通过 WebSocket 提供实时状态推送与双向通知能力。

## 连接端点与握手（已实测）

- **WebSocket URL**：`wss://ws.live.1939api.com/ws`（登录后由 [`POST /session`](/rest/auth) 响应中的 `server_options.websocketurl` 动态下发）
- **子协议 (`Sec-WebSocket-Protocol`)**：`wss`
- **服务端响应特征**：`101 Switching Protocols`（响应头 `Server: Python/3.13 aiohttp/3.14.3`、`Sec-WebSocket-Protocol: wss`）
- **鉴权方式**：在 HTTP Upgrade 握手请求头中直接传递裸 `jwt`

::: warning 与 RESTful HTTP 鉴权头格式的区别
- **RESTful HTTP** 使用 `Authorization: JWT <jwt>`（带 `JWT ` 前缀）。
- **WebSocket 握手** 实测使用 `Authorization: <jwt>`（**不带** `JWT ` 或 `Bearer ` 前缀），同时携带 `Sec-WebSocket-Protocol: wss` 与 `Origin: http://ws.live.1939api.com`。
:::

### 握手请求头示例

```http
GET /ws HTTP/1.1
Host: ws.live.1939api.com
Origin: http://ws.live.1939api.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Protocol: wss
Sec-WebSocket-Version: 13
Authorization: <REDACTED_JWT>
```

## 连接生命周期

```text
[Client]                                                [Server]
   | ---- 1. HTTPS Upgrade + Authorization: <jwt> --------> |
   | <--- 2. 101 Switching Protocols (Sec-WebSocket-Protocol: wss)
   | <--- 3. Server 推送 JSON 帧 (如 channel: "fp") ------- |
   | <=== 4. 双向频道消息 & Ping/Pong 心跳 ================> |
   | ---- 5. Close Frame (code: 1000, reason: "") --------> |
```

## 消息信封格式（已实测）

服务端推送与双向业务消息采用统一的 6 字段 JSON 文本帧结构（完整类型见 [WsMessage](/reference/models#websocket-消息-wsmessage)）：

```json
{
  "message": "refresh",
  "channel": "fp",
  "context": null,
  "timestamp": "2026-12-02T07:44:29.177014+00:00",
  "sender": "kards",
  "receiver": null
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `channel` | `string` | 消息频道标识（如 `"fp"`、`"ping"`、`"notification"`、`"touchcard"`） |
| `message` | `string` | 消息内容或动作指令（如 `"refresh"`、`"ping"`、`"pong"`、`"matchaction"`） |
| `context` | `string \| null` | 可选附加上下文（常为 `null`、`""` 或序列化后的 JSON 字符串） |
| `timestamp` | `string` | ISO 8601 UTC 时间戳（含时区偏移 `+00:00`） |
| `sender` | `string \| number` | 发送方标识（系统推送实测为 `"kards"`，玩家心跳/转发为 `player_id`） |
| `receiver` | `string \| number \| null` | 接收方标识（广播/单播上下文，实测可为 `null`、`""` 或对手 `player_id`） |
| `match_id` | `string`（可选） | **对局内上行附加字段**：客户端在对局进行中发送的帧（`ping`、`notification`、`touchcard`）会额外附带 `"match_id": "<match_id>"`；大厅阶段与服务端推送帧不含该字段 |

## 频道与事件目录

### 已通过抓包确认

| 方向 | `channel` | `message` | 说明 |
| :--- | :--- | :--- | :--- |
| `Server -> Client` | `fp` | `refresh` | 通知客户端刷新首页配置（`/fp/`），客户端建连后立即收到 |
| `Client -> Server` | `ping` | `ping` | 应用层心跳请求（大厅中为 6 字段，对局中额外携带 `match_id`） |
| `Server -> Client` | `ping` | `pong` | 心跳响应（`sender` 为当前玩家数字 ID，`context` 为 `""`） |
| `Bidirectional` | `notification` | `websocketcheck` | 对局开始时的 WebSocket 连通性检查（`context` 为序列化 JSON） |
| `Bidirectional` | `notification` | `im_here` | 对局内在线保活/存在感通知（`context` 为 `""`，`receiver` 为对手 `player_id`） |
| `Bidirectional` | `notification` | `matchaction` | 通知对手已通过 REST 提交新对局动作（`context` 为序列化 JSON，`int_1` 为 `match_id`） |
| `Bidirectional` | `touchcard` | `<card_instance_id>` | 对局中卡牌悬停/触碰同步（`message` 为卡牌实例 ID 字符串如 `"55"`，`context` 为 `"1"`，`receiver` 为对手 `player_id`） |
| `Client -> Server` | *(Close Frame)* | `code=1000` | 客户端正常退出游戏时发送标准关闭帧 `1000` |

#### 已实测消息帧示例

::: code-group

```json [ping / pong]
// Client -> Server (对局中额外带 match_id)
{
  "match_id": "90000001",
  "sender": "",
  "timestamp": "",
  "receiver": "",
  "channel": "ping",
  "message": "ping",
  "context": ""
}

// Server -> Client
{
  "message": "pong",
  "channel": "ping",
  "context": "",
  "timestamp": "2026-12-02T13:36:56.131776+00:00",
  "sender": 10000001,
  "receiver": ""
}
```

```json [notification (websocketcheck / im_here / matchaction)]
// websocketcheck
{
  "message": "websocketcheck",
  "channel": "notification",
  "context": "{\"id\": 2, \"from_player_id\": 10000001, \"notification\": \"websocketcheck\", \"int_1\": 0,\"int_2\": 0,\"str_1\": \"\",\"str_2\": \"\"}",
  "timestamp": "2026-12-02T13:46:34.004866+00:00",
  "sender": 10000002,
  "receiver": "10000001"
}

// im_here
{
  "message": "im_here",
  "channel": "notification",
  "context": "",
  "timestamp": "2026-12-02T13:46:38.859580+00:00",
  "sender": 10000002,
  "receiver": "10000001"
}

// matchaction
{
  "message": "matchaction",
  "channel": "notification",
  "context": "{\"id\": 3, \"from_player_id\": 10000001, \"notification\": \"matchaction\", \"int_1\": 90000002,\"int_2\": 0,\"str_1\": \"\",\"str_2\": \"\"}",
  "timestamp": "2026-12-02T13:46:47.304327+00:00",
  "sender": 10000002,
  "receiver": "10000001"
}
```

```json [touchcard]
{
  "message": "22",
  "channel": "touchcard",
  "context": "1",
  "timestamp": "2026-12-02T13:46:50.339093+00:00",
  "sender": 10000002,
  "receiver": "10000001"
}
```

:::

### 参考逆向服务端与客户端蓝图校验（其余载荷待抓包核验）

以下频道已结合 `comet`（`ws.py`）、`fyserver`（`WebSocketHubService.cs`）以及通过 `Flora.Cli` 解包校验官方客户端蓝图（`BP_KardsSession`、`BP_Board`、`MatchController`）确认存在，实际线上完整载荷仍以抓包为准：

- **单连接顶号策略**：同一账号只保留一条有效 WebSocket 连接。新连接建立时，服务端会向旧连接推送 `channel: "disconnect"`（`sender: "Server"`）帧，并以关闭码 `1008 Policy Violation` 关闭旧连接。

| 频道 (`channel`) | 方向 | 客户端蓝图校验 | 说明 |
| :--- | :--- | :--- | :--- |
| `emoji` | 双向转发 | `BP_KardsSession` (`OnSocketNotifyEmoji`) | 对局内表情发送（`receiver` 为对手 `player_id`） |
| `chat` | 双向转发 | 待进一步核验 | 好友私聊消息（`receiver` 为目标好友 `player_id`） |
| `notification` | 双向/推送 | `BP_KardsSession` (`challenge`) | 好友对战邀请（`message: "challenge"`，`context` 为序列化 JSON；`websocketcheck` / `im_here` / `matchaction` 已在上方实测确认） |
| `refresh_friends` | `Server -> Client` | `BP_KardsSession` | 好友上线/下线或接受好友申请时触发刷新 `/players/{player_id}/friends` |
| `disconnect` | `Server -> Client` | `BP_KardsSession` (`OnSocketNotifyDisconnect`) | 异地登录顶号、封禁或服务端主动踢出通知，随后关闭连接 |

#### 参考消息帧示例

::: code-group

```json [ping / pong]
{
  "message": "pong",
  "channel": "ping",
  "context": null,
  "timestamp": "2026-12-02T07:44:30.000000+00:00",
  "sender": "10000001",
  "receiver": ""
}
```

```json [notification (challenge)]
{
  "message": "challenge",
  "channel": "notification",
  "context": "{\"id\":1,\"from_player_id\":10000001,\"notification\":\"challenge\",\"int_1\":0,\"int_2\":0,\"str_1\":\"request\",\"str_2\":\"\"}",
  "timestamp": "2026-12-02T07:44:30.000000+00:00",
  "sender": "10000001",
  "receiver": "10000002"
}
```

```json [disconnect]
{
  "message": "账号在别处登录",
  "channel": "disconnect",
  "context": null,
  "timestamp": "",
  "sender": "Server",
  "receiver": null
}
```

:::

> `notification` 中 `challenge` 的 `context.str_1` 支持 `"request"`（发起）、`"accept"`（接受）、`"decline"`（拒绝）、`"cancel"`（取消）。

## 心跳与断线重连建议

1. 捕获连接断开或心跳超时事件后，使用带随机抖动的指数退避发起重连（例如 `1s -> 2s -> 4s -> 8s`，上限 `30s–60s`）。
2. 若收到 `1008 Policy Violation`（常见于 JWT 失效），应先重新调用 [`POST /session`](/rest/auth) 获取新 `jwt` 后再重连。

## 编写新事件文档

新增独立 WebSocket 事件说明时，可参考模板 [templates/websocket-event.md](https://github.com/kardswalker/kards-api/blob/main/templates/websocket-event.md)。
