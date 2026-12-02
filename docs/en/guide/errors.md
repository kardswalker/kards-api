# Error Codes

This page documents standard HTTP status codes, KARDS domain error codes, and WebSocket close codes.

## HTTP Status Codes

| Status | Meaning | Typical Cause & Handling |
| :--- | :--- | :--- |
| `200 OK` | Success | Parse the JSON response body normally |
| `201 Created` | Resource created | New resource created; read details from response body |
| `204 No Content` | Success (empty body) | Common for deletions or acknowledgements |
| `400 Bad Request` | Invalid request | Check path/query parameters, JSON syntax, and required fields |
| `401 Unauthorized` | Unauthenticated | Missing, malformed, or expired credentials |
| `403 Forbidden` | Forbidden | Valid credentials lack permission for this action |
| `404 Not Found` | Not found | Verify the endpoint path, Base URL, and resource ID |
| `429 Too Many Requests` | Rate limited | Honor `Retry-After` or apply exponential backoff |
| `500 Internal Server Error` | Server error | Unexpected backend failure; log context and retry cautiously |
| `502 / 503 / 504` | Gateway / unavailable | Maintenance or transient overload; retry with backoff |

## Domain Error Codes

RESTful error responses return a top-level `error` object (`code` and `description`), `message`, and `status_code` (see [ApiErrorResponse](/en/reference/models#error-payload-apierrorresponse)). Verified domain error codes:

| `error.code` | `error.description` | HTTP Status | Description | Recommended Action |
| :--- | :--- | :--- | :--- | :--- |
| `user_error` | `USER_NOT_FOUND` | `404` | Account not found (e.g., calling `POST /session` with an unbound `device_id` when `automatic_account_creation` is `false`) | Enable `automatic_account_creation` or prompt account linking |

## WebSocket Close & Error Codes

### Standard Close Codes

| Code | Meaning | Notes |
| :--- | :--- | :--- |
| `1000` | Normal Closure | Clean connection shutdown |
| `1001` | Going Away | Server restart or client disconnect |
| `1008` | Policy Violation | Often returned on auth failure or invalid frames |
| `1011` | Internal Error | Unexpected server-side processing failure |

### Custom Close Codes & Error Frames

::: info TBD
KARDS-specific custom close codes (`4000–4999`) and error frame schemas will be added here.
:::

## Error Handling Guidelines

1. **Separate retryable vs. non-retryable errors**: Do not blindly retry `400`, `403`, or `404`. Limit retries to `429` and transient `5xx` responses with backoff.
2. **Prevent `401` retry loops**: Stop retrying and prompt re-authentication if token refresh fails.
3. **Log safely**: Record method, path, status code, error code, and request ID (if present) while redacting all credentials.
