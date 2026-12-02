# Matches & Matchmaking

This module covers live-verified matchmaking (including AI/single-player matches), match start, mulligan, action sync, reconnect check, and post-match summary (including First Win of the Day) endpoints, alongside reference-based queue cancel, spectate, and replay endpoints.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: All endpoints require `Authorization: JWT <jwt>`

---

## Check Match Reconnection State

<ApiBadge method="GET" /> `/matches/v2/reconnect`

> Called after entering the home screen to check whether the player has an active match available to reconnect to.

### Response (`200 OK`)

- **No active match** (verified by live capture): Returns JSON `null`:

```json
null
```

- **Active match present**: Returns the active match state payload (exact schema TBD from in-match captures).

---

## Get Post-Match Summary

<ApiBadge method="GET" /> `/matches/v2/{match_id}/post`

> Retrieves post-match results including win state, Elo delta, nation level/XP progression, ranked stars, and level-up dust rewards.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `match_id` | `number` | Yes | Numeric match ID |

### Response (`200 OK`)

```json
{
  "dust_for_level": 20,
  "faction": "germany",
  "is_double_xp": false,
  "k_factor": 80,
  "new_elo": 2040,
  "new_level": 8,
  "new_stars": 2,
  "new_xp": 8,
  "old_elo": 2000,
  "old_level": 7,
  "old_stars": 1,
  "old_xp": 23,
  "ranked_up": false,
  "season_wins": 2,
  "winner": true
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `winner` | `boolean` | Whether the authenticated player won |
| `faction` | `string` | Primary nation played (lowercase, e.g. `"germany"`) |
| `old_elo` / `new_elo` | `number` | Elo rating before and after the match |
| `k_factor` | `number` | K-factor used for the Elo calculation |
| `old_level` / `new_level` | `number` | Nation level before and after the match |
| `old_xp` / `new_xp` | `number` | Nation XP before and after the match |
| `is_double_xp` | `boolean` | Whether double XP applied |
| `dust_for_level` | `number` | Dust awarded for leveling up |
| `old_stars` / `new_stars` | `number` | Ranked stars before and after the match |
| `ranked_up` | `boolean` | Whether the player ranked up (may be omitted on defeat) |
| `season_wins` | `number` | Total wins in the current season (may be omitted on defeat) |
| `gold_first_win_of_the_day` | `number` (optional) | **First Win of the Day** gold bonus (`20`, present on first win of the day) |
| `new_gold` | `number` (optional) | Updated gold balance after claiming the First Win of the Day bonus |

::: tip Defeat Payload
On defeat (`winner: false`), responses typically include only `faction`, `is_double_xp`, `old_level`/`new_level`, `old_stars`/`new_stars`, `old_xp`/`new_xp`, and `winner`, omitting Elo, level-up dust, and first-win fields.
:::

---

## Lobby & Match Flow (Verified)

The core matchmaking, single-player/AI lobby, ready handshake, mulligan, and match action sync endpoints below have been verified via live in-match captures (queue cancel, spectate, and replay remain reference-based).

### Matchmaking Lobby

- <ApiBadge method="POST" /> `/lobbyplayers` — Join matchmaking queue (`201 Created`, plain text `OK`):
  ```json
  {
    "player_id": 10000001,
    "deck_id": 20000001,
    "extra_data": " validate_turn_switches:1 "
  }
  ```
- <ApiBadge method="POST" /> `/singleplayerlobby` — Start a single-player / ranked AI match lobby (`201 Created`, plain text `OK`):
  ```json
  {
    "player_id": 10000001,
    "deck_id": 20000001,
    "extra_data": {
      "match_type": "battle",
      "validate_turn_switches": 1
    }
  }
  ```
- <ApiBadge method="DELETE" /> `/lobbyplayers` — Leave matchmaking queue (JSON body containing `player_id`, reference)
- <ApiBadge method="DELETE" /> `/lobbyplayers/leave` — Leave matchmaking queue (query variant: `?playerId={player_id}`, reference)

### Match Lifecycle (`/matches/v2/`)

- <ApiBadge method="GET" /> `/matches/v2/` — Poll match assignment: returns `null` while queuing, or `200 OK` `{ "match_and_starting_data": { "match": {...}, "starting_data": {...} } }` once matched (`match` holds `match_id`, `match_type`, `action_side`, `actions_url`, `match_url`, `player_status_left`/`right`, `status`; `starting_data` holds `is_ai_match`, `starting_side`, `deck_left`/`right`, `starting_hand_left`/`right`, `location_card_left`/`right`, `card_back_left`/`right`, `equipment_left`/`right`, and player callsigns/tags).
- <ApiBadge method="GET" /> `/matches/v2/{match_id}` — Fetch match status (`200 OK`, plain text `running`).
- <ApiBadge method="PUT" /> `/matches/v2/{match_id}` — Ready handshake & match end:
  - Scene loaded handshake: `{ "action": "lvl-loaded" }` → `200 OK` `{ "otherPlayerReady": 1 }`
  - End match: `{ "a": "<encrypted_packet>" }` (encrypted `end-match` payload) → `200 OK` plain text `OK`
- <ApiBadge method="POST" /> `/matches/v2/{match_id}/mulligan` — Submit opening hand mulligan (`discarded_card_ids` and `cards` array) → `201 Created` `{ "deck": [...], "replacement_cards": [...] }`.
- <ApiBadge method="GET" /> `/matches/v2/{match_id}/mulligan/left` — Fetch left player mulligan state (`{ "deck": [...], "replacement_cards": [...] }`).
- <ApiBadge method="GET" /> `/matches/v2/{match_id}/mulligan/right` — Fetch right player mulligan state (`{ "deck": [...], "replacement_cards": [...] }`).
- <ApiBadge method="POST" /> `/matches/v2/{match_id}/actions` — Submit encrypted local gameplay actions (`{ "a": "<encrypted_action_packet>" }`) → `201 Created` plain text `OK`.
- <ApiBadge method="PUT" /> `/matches/v2/{match_id}/actions` — Poll opponent actions:
  - Request: `{ "min_action_id": 1, "opponent_id": 10000002, "time_since_opponent_ping": 0 }`
  - Response (`200 OK`): `{ "match": { "player_status_left": "...", "player_status_right": "...", "status": "running" }, "actions"?: string[] }` (`actions` carries encrypted action strings when new actions are available).

---

## Spectate Match (Reference-Based)

<ApiBadge method="PUT" /> `/matches/v2/spectate`  
<ApiBadge method="POST" /> `/matches/v2/spectate`

> Spectates an ongoing match of a friend or permitted player. The initial call uses `only_info: false, match_id: -1`; subsequent polling calls use `only_info: true` with `match_id` and the next expected `action_id`.

```json
{
  "player_to_spectate_id": 10000002,
  "only_info": false,
  "match_id": -1,
  "action_id": 0
}
```

Returns a `MatchReconnect` snapshot on success, or `{}` while waiting for the match to start.

---

## Match Replay (Reference-Based)

<ApiBadge method="PUT" /> `/matches/v2/replay`

> Loads a completed match replay from the requested perspective.

```json
{
  "match_id": 10000001,
  "pov_side": "left"
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `match_id` | `number` | Yes | Target match ID |
| `pov_side` | `string` | Yes | Perspective side: `"left"` or `"right"` |

Returns a finished `MatchReconnect` replay snapshot with `match.action_side`, `match.match_url`, and `match.actions_url`.
