# Overview & Disclaimer

Welcome to the **KARDS API Community Documentation**. This site provides structured technical reference material for community and third-party developers building tools, stat trackers, and deck utilities around KARDS.

## Core Conventions

| Item | Convention | Notes |
| :--- | :--- | :--- |
| **REST Base URL** | `https://kards.live.1939api.com` | Base origin for all RESTful HTTP endpoints |
| **WebSocket Endpoint** | `wss://ws.live.1939api.com/ws` | Returned via `server_options.websocketurl` in [`POST /session`](/en/rest/auth); see [WebSocket Overview](/en/websocket/) |
| **Versioning** | No fixed version | No global fixed `/v1` path prefix |
| **Protocols** | RESTful HTTP + WebSocket | Hybrid request/response and real-time messaging |
| **Payload Format** | JSON (`UTF-8`) | See [Headers & Response Format](/en/guide/conventions) |

## Documentation Map

- **[Authentication](/en/guide/authentication)**: Credential acquisition, token attachment, and refresh lifecycle.
- **[Headers & Response Format](/en/guide/conventions)**: Shared headers, HTTP method badges, response envelopes, and data conventions.
- **[Error Codes](/en/guide/errors)**: Standard HTTP statuses, business error codes, and WebSocket close codes.
- **[Notes & Best Practices](/en/guide/notes)**: Rate limiting, caching, token redaction, and ToS compliance.
- **[RESTful HTTP API](/en/rest/)**: Module-by-module REST endpoint specifications.
- **[WebSocket API](/en/websocket/)**: Handshake, heartbeat, reconnection, and bidirectional events.
- **[Data Models](/en/reference/models)** & **[Code Examples](/en/reference/examples)**: Shared schemas and multi-language client snippets.

## Disclaimer

::: danger Please Read Carefully
1. **Unofficial Project**: This documentation is compiled and maintained by the community. It is **not published, endorsed, or supported by 1939 Games**.
2. **Intellectual Property**: KARDS, its trademarks, card assets, and backend APIs are the property of **1939 Games**.
3. **Accuracy & Stability**: Server endpoints and schemas may change or be retired across game updates without notice. Sections marked `TBD` or `Placeholder` are structural scaffolding and will be updated as specs are verified.
4. **Acceptable Use**: Developers must comply with the official KARDS Terms of Service and applicable laws. Do not use this documentation for abuse, scraping private user data, disrupting matchmaking, or cheating. You assume all responsibility for how you use these interfaces.
:::
