# Authentication

This page describes the authentication and session lifecycle for the KARDS RESTful HTTP and WebSocket APIs.

## Authentication Flow Overview

After launch, the official client executes the following bootstrap and login sequence (see [System & Config](/en/rest/system) and [Auth & Session](/en/rest/auth)):

```text
+--------+     1. GET /config & GET / (config & discovery)  +-------------------------------+
| Client | -----------------------------------------------> | https://kards.live.1939api.com |
+--------+                                                  +-------------------------------+
    |
    |  2. POST /session (device_id or account credentials)
    | ---------------------------------------------------------->
    |
    | <------- 3. RS256 JWT (24h lifetime) & websocketurl ------
    |
    |  4. Use session token for REST APIs & wss://ws.live.1939api.com/ws
    +----------------------------------------------------------->
```

## Obtaining Credentials

Currently verified via [`POST /session`](/en/rest/auth):

- **Device-ID Auto-Login (`provider: "device_id"`)**:
  - On Windows, the client reads `device_id` and `device_password` from the registry key `HKEY_CURRENT_USER\SOFTWARE\Kards`.
  - It submits `username: "device:<device_id>"` and `password: "<device_password>"`. When `automatic_account_creation` is `true`, a new KARDS account is created automatically if the device identifier is not bound to any account.
  - Players can also link a registered KARDS account to this device identifier or log in via other providers (e.g., email/Steam, samples TBD).
- **Issued Credentials**:
  - `jwt`: Standard **RS256**-signed JWT (`iss: "kards-backend"`), valid for **24 hours** (`exp - iat = 86400` seconds).
  - `jti`: Unique session identifier matching the `jti` claim inside `jwt`.
  - `server_options.websocketurl`: Provides the live WebSocket endpoint `wss://ws.live.1939api.com/ws`.

## Attaching Credentials

### RESTful HTTP Requests

Verified from post-login requests: authenticated RESTful HTTP calls pass `jwt` in the `Authorization` header using the **`JWT` scheme (not `Bearer`)**:

```http
Authorization: JWT <YOUR_JWT>
```

> Avoid passing long-lived credentials in URL query parameters where they may be logged by proxies or browser history.

### WebSocket Connections

The WebSocket endpoint is `wss://ws.live.1939api.com/ws` (returned in `POST /session` under `server_options.websocketurl`). Verified handshake requirements:

1. **Raw JWT in Header**: Pass `Authorization: <jwt>` (**without** a `JWT ` or `Bearer ` prefix, unlike RESTful HTTP which uses `Authorization: JWT <jwt>`).
2. **Subprotocol**: Include `Sec-WebSocket-Protocol: wss`.

## Token Lifecycle & Refresh

- **Lifetime**: `jwt` is valid for **24 hours** (`86400` seconds).
- **Refresh Flow**: TBD (whether clients re-call `POST /session` or use a dedicated refresh/heartbeat endpoint on `401 Unauthorized`).

## Security & Redaction

- **Never commit real credentials**: Always replace real JWTs, device IDs, device passwords, hardware hashes, and player IDs with placeholders such as `<REDACTED_JWT>` or `<REDACTED_DEVICE_ID>`.
- **Use environment variables**: Load credentials from environment variables or a secret manager rather than hardcoding them in source files.
- **Redact logs**: Strip `Authorization`, `jwt`, `jti`, `username`, and `password` before storing or sharing debug logs.
