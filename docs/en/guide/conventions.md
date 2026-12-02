# Headers & Response Format

This page defines the shared HTTP headers, method semantics, response wrappers, and data formatting conventions used across the REST API.

## Common Request Headers

| Header | Required | Example | Description |
| :--- | :--- | :--- | :--- |
| `Accept` | Recommended | `application/json` | Requests a JSON response body |
| `Content-Type` | Required with body | `application/json; charset=utf-8` | Declares a JSON request payload |
| `Authorization` | Protected endpoints | `Bearer <token>` | Session credentials (see [Authentication](/en/guide/authentication)) |
| `User-Agent` | Recommended | `kards-community-client/1.0` | Identifies your client application |
| `X-Client-Version` | TBD | `TBD` | Placeholder for any required client version header |

## HTTP Method Semantics

Endpoints are labeled with color-coded protocol/method badges:

- <ApiBadge method="GET" /> Retrieve a resource or collection (idempotent, no side effects).
- <ApiBadge method="POST" /> Create a resource, trigger an action, or submit a query payload.
- <ApiBadge method="PUT" /> Replace an entire resource.
- <ApiBadge method="PATCH" /> Partially update resource fields.
- <ApiBadge method="DELETE" /> Remove a resource or terminate a session.
- <ApiBadge method="WS" /> WebSocket real-time message or bidirectional event.

## Response Wrapper Structure

::: info TBD
The JSON structures below are placeholders illustrating typical envelope patterns. Exact top-level keys (e.g., unwrapped objects vs. `data` / `error` envelopes) will be documented once verified.
:::

### Success Response (Placeholder)

```json
{
  "data": {},
  "meta": {
    "requestId": "req_placeholder"
  }
}
```

### Error Response (Placeholder)

```json
{
  "error": {
    "code": "ERROR_CODE_PLACEHOLDER",
    "message": "Human-readable error description"
  }
}
```

## Data Formatting Conventions

| Type | Convention | Notes |
| :--- | :--- | :--- |
| **Timestamps** | TBD (ISO 8601 UTC or Unix epoch) | Precision and timezone will be noted per model/endpoint |
| **Encoding** | `UTF-8` | All text payloads use UTF-8 |
| **Nullability** | `null` or omitted | Documented in [Data Models](/en/reference/models) |
| **Pagination** | TBD (Offset/Limit or Cursor) | Specified on individual list endpoints |
