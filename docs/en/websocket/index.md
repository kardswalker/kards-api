# WebSocket API Overview

<ApiBadge method="WS" /> Real-time Messaging Protocol

Alongside REST HTTP endpoints, KARDS uses WebSocket connections for real-time bidirectional events (exact endpoint URL and event schemas to be documented).

## Connection & Handshake

- **WebSocket URL**: `TBD` (e.g., `wss://...`)
- **Subprotocols / Query Params**: `TBD`
- **Authentication**: Handshake headers, query parameters, or initial auth frame (see [Authentication](/en/guide/authentication))

## Connection Lifecycle

```text
[Client]                                          [Server]
   | ---- 1. WebSocket Handshake (HTTPS Upgrade) ----> |
   | <--- 2. 101 Switching Protocols ----------------- |
   | ---- 3. Auth / Hello Frame (if required, TBD) --> |
   | <--- 4. Session Ready / Ack (TBD) --------------- |
   | <=== 5. Bidirectional Events & Ping/Pong =======> |
   | ---- 6. Close Frame (1000) ---------------------> |
```

## Heartbeat & Reconnection

::: info TBD
The following protocol parameters will be filled in once verified:
- Heartbeat mechanism: WebSocket `Ping`/`Pong` control frames or application-level JSON heartbeat
- Interval and timeout thresholds (in seconds)
- Session resume vs. full state resynchronization after reconnect
:::

Recommended reconnection pattern:
1. On unexpected disconnect or heartbeat timeout, reconnect using exponential backoff with jitter (e.g., `1s -> 2s -> 4s -> 8s`, capped at `30s–60s`).
2. If disconnected with an authentication failure code (such as `1008`), refresh your token before reconnecting.

## Message Envelope (Placeholder)

::: info TBD
Actual frames may use JSON envelopes, opcode wrappers, or binary framing. Placeholder structure:
:::

```json
{
  "op": "event_name",
  "seq": 1,
  "data": {}
}
```

## Event Index (TBD)

### Client -> Server

| Event / Op | Description | Status |
| :--- | :--- | :--- |
| `TBD` | To be documented | `TBD` |

### Server -> Client

| Event / Op | Description | Status |
| :--- | :--- | :--- |
| `TBD` | To be documented | `TBD` |

## Adding New Event Docs

Follow the template at [templates/websocket-event.md](https://github.com/kardswalker/kards-api/blob/main/templates/websocket-event.md) when documenting individual WebSocket events.
