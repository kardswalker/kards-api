# HTTP API Overview

All HTTP endpoints share a single Base URL and communicate using standard HTTP methods and JSON payloads.

- **Base URL**: `https://kards.live.1939api.com`
- **Before You Start**: Review [Authentication](/en/guide/authentication) and [Headers & Response Format](/en/guide/conventions)

## Method Badges

Each endpoint page indicates its HTTP method with one of the following badges:

- <ApiBadge method="GET" /> Read / query a resource
- <ApiBadge method="POST" /> Create / execute an action
- <ApiBadge method="PUT" /> Replace a resource
- <ApiBadge method="PATCH" /> Partially update a resource
- <ApiBadge method="DELETE" /> Delete a resource / end a session

## API Modules

Endpoints are organized into the following module pages:

| Module | Scope | Status |
| :--- | :--- | :--- |
| **[System & Config](/en/rest/system)** | Client startup config (`/config`), root endpoint discovery (`/`), front page (`/fp/`) | `Documented` |
| **[Auth & Session](/en/rest/auth)** | Device/account login (`POST /session`), account linking (`PUT /session`), JWT issuance, initial profile | `Documented` |
| **[Player & Profile](/en/rest/player)** | Items, entitlements, friends, notifications, state/telemetry, heartbeat, stats, campaign, missions, achievements, resources & crate | `Documented` |
| **[Cards & Decks](/en/rest/cards)** | Collection (`/library`), gold conversion, packs (`/packs`), preset decks & deck management | `Documented` |
| **[Matches & Matchmaking](/en/rest/matches)** | Reconnect, matchmaking, match start, mulligan, action sync, post-match & first win; spectate/replay (reference) | `Documented (w/ Reference)` |
| **[Draft](/en/rest/draft)** | Config & reward tiers (`/draft/`), player state (`/draft/{player_id}`); entry/picks (reference) | `Documented (w/ Reference)` |
| **[Store & Events](/en/rest/store)** | Store offers (`/store/v2/`), purchases & receipts (`/store/v2/txn`), redeem codes (`/redeem/{code}`), DLC (`/store/txn/dlc`) | `Documented` |

## Adding New Endpoint Docs

Use the repository template at [templates/rest-endpoint.md](https://github.com/kardswalker/kards-api/blob/main/templates/rest-endpoint.md) so every endpoint includes consistent headers, parameter tables, response schemas, error tables, and code examples.
