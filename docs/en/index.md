---
layout: home

hero:
  name: KARDS API
  text: Unofficial Community Docs
  tagline: API reference for the KARDS WWII collectible card game (RESTful HTTP & WebSocket)
  actions:
    - theme: brand
      text: Overview & Disclaimer
      link: /en/guide/overview
    - theme: alt
      text: RESTful HTTP API
      link: /en/rest/
    - theme: alt
      text: WebSocket API
      link: /en/websocket/

features:
  - title: Hybrid REST & WebSocket
    details: Covers both HTTPS RESTful endpoints and real-time WebSocket protocols with consistent payload specifications.
  - title: Auth & Shared Conventions
    details: Documents authentication flows, common request headers, response wrappers, pagination, and encoding rules.
  - title: Error Codes & Data Models
    details: Clear references for HTTP status codes, domain error codes, WebSocket close codes, and core schemas.
  - title: Bilingual & Code Examples
    details: Maintained in both Simplified Chinese and English with ready-to-adapt cURL, Python, and TypeScript snippets.
---

::: warning Disclaimer
This is an **unofficial, community-maintained** documentation project and is **not affiliated with, endorsed by, or supported by 1939 Games**. KARDS and all related trademarks, game assets, and server APIs belong to **1939 Games**. Please comply strictly with the official Terms of Service and do not use these APIs for cheating, unfair automation, or unauthorized commercial activities.
:::

## Base URL Conventions

- **REST Base URL**: `https://kards.live.1939api.com`
- **WebSocket Endpoint**: `wss://ws.live.1939api.com/ws` (returned by [`POST /session`](/en/rest/auth); see [WebSocket Overview](/en/websocket/))
- **Versioning**: No fixed global version prefix (such as `/v1`) is assumed. Any endpoint-specific path or header requirements will be noted on the corresponding page.
