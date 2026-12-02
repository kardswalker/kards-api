# WebSocket API Overview

<ApiBadge method="WS" /> Real-time Messaging Protocol

Alongside RESTful HTTP endpoints, KARDS uses a WebSocket connection for real-time server pushes and bidirectional notifications.

## Connection & Handshake (Verified)

- **WebSocket URL**: `wss://ws.live.1939api.com/ws` (returned via `server_options.websocketurl` in [`POST /session`](/en/rest/auth))
- **Subprotocol (`Sec-WebSocket-Protocol`)**: `wss`
- **Server Signature**: `101 Switching Protocols` (`Server: Python/3.13 aiohttp/3.14.3`, `Sec-WebSocket-Protocol: wss`)
- **Authentication**: Raw `jwt` passed directly in the HTTP Upgrade `Authorization` header

::: warning Difference from RESTful HTTP Auth Header
- **RESTful HTTP** uses `Authorization: JWT <jwt>` (with the `JWT ` prefix).
- **WebSocket Handshake** uses `Authorization: <jwt>` (**raw JWT with NO `JWT ` or `Bearer ` prefix**), along with `Sec-WebSocket-Protocol: wss` and `Origin: http://ws.live.1939api.com`.
:::

### Handshake Headers Example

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

## Connection Lifecycle

```text
[Client]                                                [Server]
   | ---- 1. HTTPS Upgrade + Authorization: <jwt> --------> |
   | <--- 2. 101 Switching Protocols (Sec-WebSocket-Protocol: wss)
   | <--- 3. Server pushes JSON frame (e.g. channel: "fp") |
   | <=== 4. Bidirectional Channel Messages & Ping/Pong ==> |
   | ---- 5. Close Frame (code: 1000, reason: "") --------> |
```

## Message Envelope (Verified)

WebSocket text frames use a 6-field JSON envelope (see [WsMessage](/en/reference/models#websocket-message-wsmessage)):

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

| Field | Type | Description |
| :--- | :--- | :--- |
| `channel` | `string` | Logical channel name (e.g., `"fp"`, `"ping"`, `"notification"`, `"touchcard"`) |
| `message` | `string` | Message text or command (e.g., `"refresh"`, `"ping"`, `"pong"`, `"matchaction"`) |
| `context` | `string \| null` | Optional extra payload (`null`, `""`, or stringified JSON) |
| `timestamp` | `string` | ISO 8601 UTC timestamp with offset (`+00:00`) |
| `sender` | `string \| number` | Sender identifier (`"kards"` for system pushes, `player_id` for player frames) |
| `receiver` | `string \| number \| null` | Target identifier (`null`, `""`, or opponent `player_id`) |
| `match_id` | `string` (optional) | **In-match outbound field**: client frames sent during a match (`ping`, `notification`, `touchcard`) include `"match_id": "<match_id>"`; omitted in lobby and server-pushed frames |

## Channel & Event Index

### Verified via Live Capture

| Direction | `channel` | `message` | Description |
| :--- | :--- | :--- | :--- |
| `Server -> Client` | `fp` | `refresh` | Prompts the client to refresh front-page config (`/fp/`) upon connecting |
| `Client -> Server` | `ping` | `ping` | Application-level heartbeat request (6 fields in lobby, plus `match_id` in match) |
| `Server -> Client` | `ping` | `pong` | Heartbeat response (`sender` is player ID, `context` is `""`) |
| `Bidirectional` | `notification` | `websocketcheck` | In-match WebSocket connectivity check (`context`: stringified JSON) |
| `Bidirectional` | `notification` | `im_here` | In-match presence ping (`context`: `""`, `receiver`: opponent `player_id`) |
| `Bidirectional` | `notification` | `matchaction` | Notifies opponent that new match actions were posted via REST (`context`: stringified JSON with `int_1` = `match_id`) |
| `Bidirectional` | `touchcard` | `<card_instance_id>` | In-match card hover/focus sync (`message`: card instance ID string e.g. `"55"`, `context`: `"1"`, `receiver`: opponent `player_id`) |
| `Client -> Server` | *(Close Frame)* | `code=1000` | Clean client shutdown close frame (`1000`) |

#### Verified Frame Examples

::: code-group

```json [ping / pong]
// Client -> Server (includes match_id during a match)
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

### Reference & Client-Verified Channels (Remaining Payloads Pending Capture)

Cross-checked against `comet` (`ws.py`), `fyserver` (`WebSocketHubService.cs`), and official client blueprints unpacked from `kards-Windows.pak` via `Flora.Cli` (`BP_KardsSession`, `BP_Board`, `MatchController`); exact live payloads for these remaining channels await capture:

- **Single-Connection Policy**: Only one active WebSocket connection is kept per account. Connecting from a new client sends a `channel: "disconnect"` (`sender: "Server"`) frame to the previous socket and closes it with `1008 Policy Violation`.

| Channel (`channel`) | Direction | Client Blueprint Check | Description |
| :--- | :--- | :--- | :--- |
| `emoji` | Relayed | `BP_KardsSession` (`OnSocketNotifyEmoji`) | In-match emote broadcast (`receiver`: opponent `player_id`) |
| `chat` | Relayed | Pending check | Friend-to-friend chat (`receiver`: target `player_id`) |
| `notification` | Bidirectional / Push | `BP_KardsSession` (`challenge`) | Friend challenges (`message: "challenge"`, stringified `context`; `websocketcheck`, `im_here`, and `matchaction` are verified above) |
| `refresh_friends` | `Server -> Client` | `BP_KardsSession` | Prompts refreshing `/players/{player_id}/friends` on friend online/offline change |
| `disconnect` | `Server -> Client` | `BP_KardsSession` (`OnSocketNotifyDisconnect`) | Duplicate login, ban, or server-initiated disconnect notice prior to closing |

#### Reference Frame Examples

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
  "message": "Session replaced by another login",
  "channel": "disconnect",
  "context": null,
  "timestamp": "",
  "sender": "Server",
  "receiver": null
}
```

:::

> For `notification` (`challenge`), `context.str_1` supports `"request"`, `"accept"`, `"decline"`, and `"cancel"`.

## Heartbeat & Reconnection

1. On unexpected disconnect or heartbeat timeout, reconnect using exponential backoff with jitter (`1s -> 2s -> 4s -> 8s`, capped at `30s–60s`).
2. If disconnected with `1008 Policy Violation` (expired or invalid JWT), re-authenticate via [`POST /session`](/en/rest/auth) before reconnecting.

## Adding New Event Docs

Follow the template at [templates/websocket-event.md](https://github.com/kardswalker/kards-api/blob/main/templates/websocket-event.md) when documenting individual WebSocket events.
