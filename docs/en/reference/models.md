# Data Models

This page centralizes shared object schemas, enums, and domain models referenced across multiple endpoints.

## Schema Conventions

- Models are written as **TypeScript interfaces** for clarity.
- Optional properties are marked with `field?: type`; nullable properties are marked with `type | null`.
- Unverified fields or structures are explicitly labeled `TBD`.

## Shared Models (Placeholder)

### Error Payload (`ApiError`)

::: info TBD
Placeholder schema; exact field names will be updated to match live server responses.
:::

```ts
export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}
```

### WebSocket Envelope (`WsEnvelope`)

```ts
export interface WsEnvelope<T = unknown> {
  op: string
  seq?: number
  data: T
}
```

## Domain Models Roadmap

Full schemas for the following entities will be added alongside their endpoint docs:

- **Player / Profile**: `TBD`
- **Card**: `TBD`
- **Deck**: `TBD`
- **Match**: `TBD`
- **LeaderboardEntry**: `TBD`
