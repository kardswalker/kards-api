# RESTful HTTP API Overview

All RESTful HTTP endpoints share a single Base URL and communicate using standard HTTP methods and JSON payloads.

- **Base URL**: `https://kards.live.1939api.com`
- **Before You Start**: Review [Authentication](/en/guide/authentication) and [Headers & Response Format](/en/guide/conventions)

## Method Badges

Each endpoint page indicates its HTTP method with one of the following badges:

- <ApiBadge method="GET" /> Read / query a resource
- <ApiBadge method="POST" /> Create / execute an action
- <ApiBadge method="PUT" /> Replace a resource
- <ApiBadge method="PATCH" /> Partially update a resource
- <ApiBadge method="DELETE" /> Delete a resource / end a session

## Planned Modules (TBD)

As endpoint specifications are added, pages will be organized under these modules:

| Module | Planned Scope | Status |
| :--- | :--- | :--- |
| **[System & Config](/en/rest/system)** | Client startup config (`/config`), root endpoint discovery (`/`), front page (`/fp/`) | `Documented` |
| **[Auth & Session](/en/rest/auth)** | Device/account login (`POST /session`), JWT issuance, initial profile | `Documented` |
| **[Player & Profile](/en/rest/player)** | Items, entitlements, friends, notifications, EULA/telemetry, heartbeat, stats, campaign, missions, achievements, resources & crate | `Documented` |
| **[Cards & Decks](/en/rest/cards)** | Collection (`/library`), packs (`/packs`), deck CRUD (reference) | `Documented (w/ Reference)` |
| **[Matches & Matchmaking](/en/rest/matches)** | Reconnect check (`/matches/v2/reconnect`), lobby & match flow (reference) | `Documented (w/ Reference)` |
| **[Draft](/en/rest/draft)** | Draft run, deck building, and retire routes (reference) | `Reference-Based` |
| **[Store & Events](/en/rest/store)** | Store offers (`/store/v2/`), receipts (`/store/v2/txn`), DLC (`/store/txn/dlc`) | `Documented` |

## Adding New Endpoint Docs

Use the repository template at [templates/rest-endpoint.md](https://github.com/kardswalker/kards-api/blob/main/templates/rest-endpoint.md) so every endpoint includes consistent headers, parameter tables, response schemas, error tables, and code examples.
