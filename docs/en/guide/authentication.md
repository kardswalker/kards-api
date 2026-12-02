# Authentication

This page outlines the authentication and authorization architecture for both KARDS REST HTTP and WebSocket APIs. Exact field names and token formats will be updated as concrete endpoint details are added.

## Authentication Flow Overview

```text
+--------+       1. Login / Credential Exchange (TBD)      +--------------------------+
| Client | ----------------------------------------------> | https://kards.live.1939api.com |
+--------+                                                 +--------------------------+
    |                                                                  |
    | <-------------- 2. Session Credentials / Token (TBD) ------------+
    |
    |  3. Attach token to REST headers or WebSocket handshake
    +------------------------------------------------------------------>
```

## Obtaining Credentials

::: info TBD
The following details will be filled in once verified against actual auth endpoints:
- Login / token exchange endpoint path (e.g., Steam or account credential exchange)
- Required request parameters and client/device identifiers
- Returned token fields (access token, refresh token, expiration timestamp, etc.)
:::

## Attaching Credentials

### REST HTTP Requests

Credentials are typically sent via an HTTP request header (exact header name and scheme to be confirmed):

```http
Authorization: Bearer <YOUR_TOKEN>
```

> Avoid passing long-lived credentials in URL query parameters where they may be logged by proxies or browser history.

### WebSocket Connections

WebSocket authentication generally happens in one of two ways (to be confirmed for KARDS):

1. **Handshake phase**: Via HTTP Upgrade headers or connection query parameters.
2. **Initial frame**: Sending an authentication message (e.g., `auth` / `hello`) immediately after the socket opens.

## Token Lifecycle & Refresh

- **Expiration**: TBD
- **Refresh Flow**: TBD (when receiving `401 Unauthorized` or an auth-expired error code, refresh or re-authenticate)
- **Session Concurrency**: TBD (whether logging in from a new client invalidates existing tokens)

## Security & Redaction

- **Never commit real credentials**: Always replace real tokens, cookies, and account secrets with placeholders such as `<REDACTED_TOKEN>`.
- **Use environment variables**: Load tokens from environment variables or a secret manager rather than hardcoding them in source files.
- **Redact logs**: Strip `Authorization`, `Cookie`, and auth payload fields before storing or sharing debug logs.
