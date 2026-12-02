# REST HTTP API Overview

All REST HTTP endpoints share a single Base URL and communicate using standard HTTP methods and JSON payloads.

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
| **Auth & Session** | Login, token exchange/refresh, session status | `TBD` |
| **Player & Profile** | Player profile, rank, career statistics | `TBD` |
| **Cards & Decks** | Card catalog metadata, collection, deck lists & deck codes | `TBD` |
| **Matches & Leaderboard** | Ladder rankings, match history, season info | `TBD` |
| **Store & Events** | Shop offers, missions, active events (if applicable) | `TBD` |

## Adding New Endpoint Docs

Use the repository template at [templates/rest-endpoint.md](https://github.com/kardswalker/kards-api/blob/main/templates/rest-endpoint.md) so every endpoint includes consistent headers, parameter tables, response schemas, error tables, and code examples.
