# Player & Profile

## Get Player Items & Equipped Cosmetics

<ApiBadge method="GET" /> `/items/{player_id}`

> Retrieves the player's owned items (emotes, board items, cardbacks, etc.) and currently equipped cosmetics. This URL is also advertised under `endpoints.my_items` in `GET /`.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`, see [Authentication](/en/guide/authentication))
- **Rate Limit**: TBD

## Request Headers

| Header | Type | Required | Example / Notes |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | Yes | `kards.live.1939api.com` |
| `Authorization` | `string` | Yes | `JWT <jwt>` |
| `Accept` | `string` | Recommended | `application/json` |
| `Accept-Encoding` | `string` | Recommended | `deflate, gzip` |
| `X-Api-Key` | `string` | Recommended | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | Recommended | Official UE5 client string; see [Headers & Response Format](/en/guide/conventions) |

## Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID (matching the authenticated session's `player_id`) |

## Query Parameters & Request Body

None.

## Response (`200 OK`)

Returns a top-level JSON object directly:

```json
{
  "date": "2026-12-02 07:44:30",
  "equipped_items": [],
  "items": [
    { "cnt": 0, "details": "{}", "item_id": "emote_hello" },
    { "cnt": 0, "details": "{}", "item_id": "emote_greetings" },
    { "cnt": 0, "details": "{}", "item_id": "item_lugerinn" },
    { "cnt": 0, "details": "{}", "item_id": "cardback_starter_britain" },
    { "cnt": 0, "details": "{}", "item_id": "cardback_starter_german" },
    { "cnt": 0, "details": "{}", "item_id": "cardback_starter_japan" },
    { "cnt": 0, "details": "{}", "item_id": "cardback_starter_soviet" },
    { "cnt": 0, "details": "{}", "item_id": "cardback_starter_usa" }
  ]
}
```

### Top-Level Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `date` | `string` | Current server UTC timestamp (`YYYY-MM-DD HH:MM:SS`) |
| `equipped_items` | `unknown[]` | List of currently equipped cosmetic slots; empty array `[]` when nothing is equipped |
| `items` | `PlayerItem[]` | List of owned/unlocked items |

### `items` Element Fields (`PlayerItem`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `item_id` | `string` | Item identifier (e.g., `emote_*`, `item_*`, `cardback_*`) |
| `cnt` | `number` | Item count (observed as `0` for starter/default unlocked items) |
| `details` | `string` | **Stringified JSON** for item metadata (defaults to `"{}"`) |

### Errors

See [Error Codes](/en/guide/errors) for standard HTTP status codes and error envelope format.

## Notes

- **Double-encoded `details`**: `items[].details` is a JSON-encoded string (observed as `"{}"`); parse it with `JSON.parse()` if reading nested metadata.
- **Starter Inventory**: Newly created accounts start with default emotes (`emote_*`), board items (`item_lugerinn`), and starter cardbacks (`cardback_starter_*`).
- **Timestamp Format**: The `date` field uses space-separated `YYYY-MM-DD HH:MM:SS` UTC format.

## Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/items/<player_id>" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

player_id = os.environ["KARDS_PLAYER_ID"]
jwt = os.environ["KARDS_JWT"]

url = f"https://kards.live.1939api.com/items/{player_id}"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

resp = requests.get(url, headers=headers, timeout=10)
resp.raise_for_status()
data = resp.json()
print("Items count:", len(data["items"]))
```

```ts [TypeScript]
const playerId = process.env.KARDS_PLAYER_ID ?? '<player_id>'
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch(`https://kards.live.1939api.com/items/${playerId}`, {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `JWT ${jwt}`,
    'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
  }
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const data = await response.json()
console.log(data.items)
```

:::

---

## Equip Player Items & Emotes

<ApiBadge method="POST" /> `/items/{player_id}`

> Equips an emote or board prop to a major-nation slot, or updates the player's avatar.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Request Body

```json
{
  "item_id": "emote_greetings",
  "slot": "emote_1",
  "faction": "Germany"
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `item_id` | `string \| number` | Yes | Item identifier (e.g. `"emote_greetings"`, `"item_lugerinn"`, `"avatar_feldgrau"`) |
| `slot` | `string` | Yes | Target slot: `emote_1`–`emote_8` for emotes, `item_1` for board prop, `avatar` for avatar |
| `faction` | `string` | Yes | Major nation (`Germany`, `Britain`, `Soviet`, `USA`, `Japan`), or `"NotAvailable"` when equipping `avatar` |

### Response (`200 OK`)

Returns plain text `OK` on success.

---

## Get Player Entitlements

<ApiBadge method="GET" /> `/entitlements/{player_id}`

> Retrieves the player's unlocked cosmetic entitlements, categorized by `entitlementType` (`emote`, `cardback`, `prop`).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`, see [Authentication](/en/guide/authentication))
- **Rate Limit**: TBD

### Request Headers

| Header | Type | Required | Example / Notes |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | Yes | `kards.live.1939api.com` |
| `Authorization` | `string` | Yes | `JWT <jwt>` |
| `Accept` | `string` | Recommended | `application/json` |
| `Accept-Encoding` | `string` | Recommended | `deflate, gzip` |
| `X-Api-Key` | `string` | Recommended | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | Recommended | Official UE5 client string; see [Headers & Response Format](/en/guide/conventions) |

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID (matching the authenticated session's `player_id`) |

### Query Parameters & Request Body

None.

### Response (`200 OK`)

Returns a top-level **JSON array** directly (no outer object wrapper):

```json
[
  { "entitlementType": "emote", "name": "emote_greetings" },
  { "entitlementType": "emote", "name": "emote_thanks" },
  { "entitlementType": "cardback", "name": "cardback_starter_britain" },
  { "entitlementType": "cardback", "name": "cardback_starter_german" },
  { "entitlementType": "cardback", "name": "cardback_starter_japan" },
  { "entitlementType": "cardback", "name": "cardback_starter_soviet" },
  { "entitlementType": "cardback", "name": "cardback_starter_usa" },
  { "entitlementType": "prop", "name": "item_lugerinn" }
]
```

#### Array Element Fields (`PlayerEntitlement`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `entitlementType` | `string` | Entitlement category; observed values: `"emote"`, `"cardback"`, `"prop"` (board item) |
| `name` | `string` | Entitlement identifier matching `item_id` in `GET /items/{player_id}` |

#### Errors

See [Error Codes](/en/guide/errors) for standard HTTP status codes and error envelope format.

### Notes

- **Double-Slash Path Quirk**: The official client has been observed sending `GET //entitlements/{player_id}` (with a leading double slash), which is equivalent to `/entitlements/{player_id}` behind Nginx.
- **Top-Level Array**: Unlike `/items/{player_id}`, this endpoint returns a top-level JSON array directly.

### Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/entitlements/<player_id>" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

player_id = os.environ["KARDS_PLAYER_ID"]
jwt = os.environ["KARDS_JWT"]

url = f"https://kards.live.1939api.com/entitlements/{player_id}"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

resp = requests.get(url, headers=headers, timeout=10)
resp.raise_for_status()
entitlements = resp.json()
print("Entitlements count:", len(entitlements))
```

```ts [TypeScript]
const playerId = process.env.KARDS_PLAYER_ID ?? '<player_id>'
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch(`https://kards.live.1939api.com/entitlements/${playerId}`, {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `JWT ${jwt}`,
    'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
  }
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const entitlements = await response.json()
console.log(entitlements)
```

:::

---

## Get Player Friends & Recent Opponents

<ApiBadge method="GET" /> `/players/{player_id}/friends`

> Retrieves the player's friend list (including pending requests) and recent match opponents.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`, see [Authentication](/en/guide/authentication))
- **Rate Limit**: TBD

### Request Headers

| Header | Type | Required | Example / Notes |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | Yes | `kards.live.1939api.com` |
| `Authorization` | `string` | Yes | `JWT <jwt>` |
| `Accept` | `string` | Recommended | `application/json` |
| `Accept-Encoding` | `string` | Recommended | `deflate, gzip` |
| `X-Api-Key` | `string` | Recommended | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | Recommended | Official UE5 client string; see [Headers & Response Format](/en/guide/conventions) |

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID (matching the authenticated session's `player_id`) |

### Query Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `action` | `string` | Yes | `player-friends` | Fixed action identifier |
| `get_mapped_values` | `boolean` | Recommended | `true` | Whether to include mapped player display fields |

### Request Body

None.

### Response (`200 OK`)

Returns a top-level JSON object directly (sample from a new account with no friends or match history):

```json
{
  "friends": [],
  "previous_opponents": []
}
```

#### Top-Level Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `friends` | `unknown[]` | Friend and friend-request entries (element schema TBD from non-empty captures) |
| `previous_opponents` | `unknown[]` | Recent match opponent entries (element schema TBD from non-empty captures) |

#### Errors

See [Error Codes](/en/guide/errors) for standard HTTP status codes and error envelope format.

### Notes

- **Double-Slash Path Quirk**: The official client sends `GET //players/{player_id}/friends?...` (with a leading double slash); documented here under the canonical `/players/{player_id}/friends` path.

### Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/players/<player_id>/friends?action=player-friends&get_mapped_values=true" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

player_id = os.environ["KARDS_PLAYER_ID"]
jwt = os.environ["KARDS_JWT"]

url = f"https://kards.live.1939api.com/players/{player_id}/friends"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}
params = {"action": "player-friends", "get_mapped_values": "true"}

resp = requests.get(url, headers=headers, params=params, timeout=10)
resp.raise_for_status()
data = resp.json()
print("Friends:", len(data["friends"]), "Previous opponents:", len(data["previous_opponents"]))
```

```ts [TypeScript]
const playerId = process.env.KARDS_PLAYER_ID ?? '<player_id>'
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch(
  `https://kards.live.1939api.com/players/${playerId}/friends?action=player-friends&get_mapped_values=true`,
  {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `JWT ${jwt}`,
      'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
    }
  }
)

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const data = await response.json()
console.log(data.friends, data.previous_opponents)
```

:::

---

## Add Friend / Accept Friend Request

<ApiBadge method="POST" /> `/players/{player_id}/friends`

> Sends a new friend request or accepts an incoming friend request (both actions share the same `POST` endpoint).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Request Body

- **Send friend request by callsign + tag**:

```json
{
  "friend_id": -1,
  "friend_name": "Commander",
  "friend_tag": 1234
}
```

- **Accept incoming friend request**:

```json
{
  "friend_id": 10000002,
  "friend_name": "",
  "friend_tag": -1
}
```

### Response (`201 Created`)

```json
{
  "friend_id": 10000002
}
```

On success, the server pushes a `refresh_friends` message over WebSocket so both clients refresh their friend lists.

---

## Remove Friend / Cancel Request

<ApiBadge method="DELETE" /> `/players/{player_id}/friends`

> Removes an existing friend or cancels/declines a pending friend request.

### Request Body

```json
{
  "friend_id": 10000002
}
```

### Response (`200 OK`)

Returns `200 OK`.

---

## Get Player Notifications

<ApiBadge method="GET" /> `/players/notifications/{player_id}`

> Polls pending notifications for the specified player (such as friend match challenges or social notifications). Requested during post-login client initialization.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`, see [Authentication](/en/guide/authentication))
- **Rate Limit**: TBD

### Request Headers

| Header | Type | Required | Example / Notes |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | Yes | `kards.live.1939api.com` |
| `Authorization` | `string` | Yes | `JWT <jwt>` |
| `Accept` | `string` | Recommended | `application/json` |
| `Accept-Encoding` | `string` | Recommended | `deflate, gzip` |
| `X-Api-Key` | `string` | Recommended | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | Recommended | Official UE5 client string; see [Headers & Response Format](/en/guide/conventions) |

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID (matching the authenticated session's `player_id`) |

### Query Parameters & Request Body

None.

### Response (`200 OK`)

Returns a top-level **JSON array** directly (`[]` when there are no pending notifications; non-empty notification element schema TBD):

```json
[]
```

#### Errors

See [Error Codes](/en/guide/errors) for standard HTTP status codes and error envelope format.

### Notes

- **Top-Level Array**: Like `/entitlements/{player_id}`, this endpoint returns a top-level JSON array directly.

### Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/players/notifications/<player_id>" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

player_id = os.environ["KARDS_PLAYER_ID"]
jwt = os.environ["KARDS_JWT"]

url = f"https://kards.live.1939api.com/players/notifications/{player_id}"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

resp = requests.get(url, headers=headers, timeout=10)
resp.raise_for_status()
notifications = resp.json()
print("Notifications count:", len(notifications))
```

```ts [TypeScript]
const playerId = process.env.KARDS_PLAYER_ID ?? '<player_id>'
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch(`https://kards.live.1939api.com/players/notifications/${playerId}`, {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    Authorization: `JWT ${jwt}`,
    'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
  }
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const notifications = await response.json()
console.log(notifications)
```

:::

---

## Send Friend Notification & Challenge

<ApiBadge method="POST" /> `/players/notifications/{player_id}`

> Sends a friendly match challenge to a friend or responds to a pending challenge (`accept`, `decline`, `cancel`). Here `player_id` is the target friend's player ID.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Request Body (`FriendNotificationRequest`)

```json
{
  "id": 1,
  "from_player_id": 10000001,
  "notification": "challenge",
  "int_1": 0,
  "int_2": 0,
  "str_1": "request",
  "str_2": ""
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Recommended | Notification or challenge sequence ID |
| `from_player_id` | `number` | Yes | Challenger player ID |
| `notification` | `string` | Yes | Notification type: `"challenge"` (friendly match) or `"rematch"` (rematch invite) |
| `int_1` / `int_2` | `number` | No | Extra integer parameters (default `0`) |
| `str_1` | `string` | Yes | Challenge action: `"request"`, `"accept"`, `"decline"`, or `"cancel"` |
| `str_2` | `string` | No | Extra string parameter (default `""`) |

### Response (`201 Created`)

Returns `201 Created` (empty body) and relays the notification payload to the target player over the WebSocket `notification` channel.

---

## Update Player State & Telemetry Events

<ApiBadge method="PUT" /> `/players/{player_id}`

> Updates player account state, claims login rewards, skips or marks tutorial completion flags, clears newly acquired card highlights, sets the player callsign, and submits client telemetry events. Verified from live captures for `accept-eula`, `login-reward`, `skip-tutorial`, `set-tutorials-seen`, `remove-new-cards`, `set-name`, and `log-player-event`.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Rate Limit**: TBD

### Request Body

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `action` | `string` | Yes | Action name; verified: `"accept-eula"`, `"login-reward"`, `"skip-tutorial"`, `"set-tutorials-seen"`, `"remove-new-cards"`, `"set-name"`, `"log-player-event"` |
| `value` | `string` | Yes | Action payload (see below) |

#### Verified `action` Values

| `action` | `value` Format / Example | Description |
| :--- | :--- | :--- |
| `accept-eula` | `"accepted"` | Accept End User License Agreement |
| `login-reward` | `"<day>;<param>"` (e.g., `"1;55425"`) | Claim daily login reward for `day` (sent with `?new` query flag) |
| `skip-tutorial` | `"<faction>"` (e.g., `"Germany"`) | Skip the tutorial for a major nation (`Germany`, `Britain`, `Soviet`, `USA`, `Japan`) |
| `set-tutorials-seen` | `"unlocking_germany_1"` | Mark a tutorial step as seen/completed |
| `remove-new-cards` | `"<card_type_id>"` (e.g., `"card_unit_panzer_38_t"`) | Clears the "new" highlight badge for an inspected card from `new_cards` |
| `set-name` | `"<callsign>"` (e.g., `"Commander"`) | Set or update the player's callsign; returns the updated `player_name` and server-assigned 4-digit `player_tag` |
| `log-player-event` | `"<topic>;<json_payload>"` | Submit analytics or FPS telemetry (`<topic>` followed by `;` and a JSON payload string) |

#### `log-player-event` Examples

```json
{
  "action": "log-player-event",
  "value": "event.player.firebase;{\"faction\": \"Germany\", \"event_name\": \"tutorial_selected\"}"
}
```

```json
{
  "action": "log-player-event",
  "value": "event.player.stats.fps;{\"profile_context\":\"npe_battle_Germany_1\",\"device_profile\":\"Windows\",\"scalability_level\":\"3\",\"resolution\":\"X=1920 Y=1080\",\"framerate\":\"59.984802\"}"
}
```

### Response (`200 OK`)

- **`accept-eula` / `skip-tutorial` / `set-tutorials-seen` / `remove-new-cards` / `log-player-event`**: Return an empty JSON object `{}`:

```json
{}
```

- **`set-name`**: Returns the updated callsign and assigned 4-digit tag:

```json
{
  "player_name": "Commander",
  "player_tag": 1234
}
```

- **`login-reward`**: Returns the claimed day, next reset timestamp, and granted `rewards` array (see [LoginRewardResponse](/en/reference/models#login-reward-response-loginrewardresponse)):

```json
{
  "day": 1,
  "reset": "2026-12-03 07:44:28",
  "rewards": [
    {
      "data": {
        "itemType": "diamonds"
      },
      "qty": 10
    }
  ]
}
```

---

## Player Online Heartbeat & Disconnect

<ApiBadge method="PUT" /> `/players/{player_id}/heartbeat`  
<ApiBadge method="DELETE" /> `/players/{player_id}/heartbeat`

> Maintains online presence. Clients send `PUT` periodically while active and `DELETE` when shutting down gracefully. Also advertised as `heartbeat_url` in `POST /session`.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None (`Content-Length: 0`)

### Response (`200 OK`)

Both `PUT` and `DELETE` return an empty JSON object `{}`:

```json
{}
```

---

## Get Player Career Statistics

<ApiBadge method="GET" /> `/playerstats/{player_id}`

> Retrieves cumulative career stats including total wins/losses, highest rank, Officer Club position, and win streaks.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Response (`200 OK`)

Returns a top-level **JSON array** (`PlayerStat[]`):

```json
[
  { "stat_int": 0, "stat_name": "total_wins" },
  { "stat_int": 0, "stat_name": "total_lost" },
  { "stat_int": -100, "stat_name": "top_oc_pos" },
  { "stat_int": -1, "stat_name": "highest_rank" },
  { "stat_int": 0, "stat_name": "top_streak" },
  { "stat_int": 0, "stat_name": "current_winning_streak_battle" }
]
```

| `stat_name` | Type | Description |
| :--- | :--- | :--- |
| `total_wins` | `number` | Total wins |
| `total_lost` | `number` | Total losses |
| `top_oc_pos` | `number` | Best Officer Club ranking (`-100` when unranked) |
| `highest_rank` | `number` | Highest ladder rank achieved (`-1` when unranked) |
| `top_streak` | `number` | Longest win streak |
| `current_winning_streak_battle` | `number` | Current ranked win streak |

---

## Get Player Campaign Progress

<ApiBadge method="GET" /> `/campaign/{player_id}`

> Retrieves the player's single-player PVE campaign progress (advertised as `endpoints.campaign` when authenticated).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Response (`200 OK`)

Returns a top-level **JSON array** (`[]` when no campaign progress exists; non-empty element schema TBD):

```json
[]
```

---

## Get Daily Missions

<ApiBadge method="GET" /> `/players/{player_id}/dailymissions`

> Retrieves the player's active daily/recruit missions and progress (advertised as `dailymissions_url` in `POST /session`).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Response (`200 OK`)

```json
{
  "missions": [
    {
      "canceled": false,
      "completed_date": null,
      "counter": 0,
      "create_date": "2026-12-02T12:14:09.422193Z",
      "details": null,
      "id": 100000001,
      "mission_id": "recruit_play_battle_any",
      "modify_date": "2026-12-02T12:14:09.422193Z",
      "player_id": 10000001,
      "slot": 1
    },
    {
      "canceled": false,
      "completed_date": null,
      "counter": 0,
      "create_date": "2026-12-02T12:14:09.422193Z",
      "details": null,
      "id": 100000002,
      "mission_id": "recruit_buy_pack",
      "modify_date": "2026-12-02T12:14:09.422193Z",
      "player_id": 10000001,
      "slot": 2
    },
    {
      "canceled": false,
      "completed_date": null,
      "counter": 0,
      "create_date": "2026-12-02T12:14:09.422193Z",
      "details": null,
      "id": 100000003,
      "mission_id": "recruit_open_pack",
      "modify_date": "2026-12-02T12:14:09.422193Z",
      "player_id": 10000001,
      "slot": 3
    }
  ]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `number` | Mission instance record ID |
| `mission_id` | `string` | Mission template key (e.g., `recruit_play_battle_any`, `recruit_buy_pack`, `recruit_open_pack`) |
| `player_id` | `number` | Player profile ID |
| `slot` | `number` | Mission slot index (`1`, `2`, `3`) |
| `counter` | `number` | Current progress counter |
| `canceled` | `boolean` | Whether the mission was canceled |
| `completed_date` | `string \| null` | Completion timestamp (ISO 8601 UTC) |
| `create_date` / `modify_date` | `string` | Creation and modification timestamps (ISO 8601 UTC) |
| `details` | `unknown \| null` | Optional mission metadata |

---

## Complete / Update Daily Mission

<ApiBadge method="PUT" /> `/players/{player_id}/dailymissions`

> Submits a daily mission action (such as `action: "finish"` to complete the mission and claim its rewards).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Content-Type**: `application/json`

### Request Body

```json
{
  "id": 100000001,
  "action": "finish",
  "counter": 0
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Mission instance record ID (from `GET /players/{player_id}/dailymissions`) |
| `action` | `string` | Yes | Mission action; verified: `"finish"` |
| `counter` | `number` | Yes | Progress counter value |

### Response (`200 OK`)

```json
{
  "rewards": [
    {
      "data": {
        "itemType": "gold"
      },
      "qty": 100
    }
  ]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `rewards` | `StoreOfferItem[]` | Granted mission rewards (such as `gold`) |

---

## Get Player Achievements

<ApiBadge method="GET" /> `/players/{player_id}/achievements`

> Retrieves the player's unlocked achievements (advertised as `achievements_url` in `POST /session`).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Response (`200 OK`)

Returns a top-level **JSON array** directly (`PlayerAchievement[]`, or `[]` when no achievements exist yet):

```json
[
  {
    "counter": 1,
    "create_date": "2026-12-02T13:16:01.682860Z",
    "details": {},
    "id": 100000001,
    "last_claim_level": 0,
    "modify_date": "2026-12-02T13:16:01.682860Z",
    "name": "starters",
    "player_id": 10000001
  }
]
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `number` | Achievement record ID |
| `name` | `string` | Achievement identifier (e.g., `"starters"`) |
| `player_id` | `number` | Player profile ID |
| `counter` | `number` | Current progress counter |
| `last_claim_level` | `number` | Highest claimed achievement tier |
| `details` | `Record<string, unknown>` | Additional metadata object |
| `create_date` / `modify_date` | `string` | Creation and modification timestamps (ISO 8601 UTC) |

---

## Update Achievement Progress (Verified)

<ApiBadge method="PUT" /> `/players/{player_id}/achievements`

> Batch-updates player achievement progress counters.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Content-Type**: `application/json`

### Request Body

```json
{
  "action": "setmany",
  "setmany": [
    {
      "key": "recruit",
      "value": 2
    }
  ]
}
```

### Response (`200 OK`)

Returns an empty JSON object `{}`.

---

## Get Player Resources

<ApiBadge method="GET" /> `/players/{player_id}/resources`

> Retrieves the player's current currency and resource balances (gold, diamonds, dust, draft tickets, and claimable crate level).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None

### Response (`200 OK`)

```json
{
  "claimable_crate_level": 0,
  "diamonds": 10,
  "draft_admissions": 0,
  "dust": 0,
  "gold": 0
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `claimable_crate_level` | `number` | Currently claimable supply crate level |
| `diamonds` | `number` | Diamonds balance |
| `draft_admissions` | `number` | Draft (arena) tickets balance |
| `dust` | `number` | Wildcard / crafting dust balance |
| `gold` | `number` | Gold balance |

---

## Claim Supply Crate

<ApiBadge method="PUT" /> `/crate/claim`

> Claims the player's available supply crate rewards and returns the granted dust and reward items.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None (`Content-Length: 0`)

### Response (`200 OK`)

```json
{
  "dust": 0,
  "items": [
    {
      "data": {
        "dust": 0,
        "isGold": null,
        "itemType": "card",
        "name": "card_wildcard_standard"
      },
      "qty": 1
    },
    {
      "data": {
        "itemType": "gold"
      },
      "qty": 30
    }
  ]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `dust` | `number` | Dust granted by this crate claim |
| `items` | `StoreOfferItem[]` | Granted reward items (`data.itemType` such as `card`, `gold`, etc., and `qty`) |

---

## Claim National Level Reward

<ApiBadge method="PUT" /> `/nationalrewards/{faction}/{level}`

> Claims the progression reward for reaching a specific level in a major nation (such as cards, gold cards, packs, currencies, or cosmetic items). Applies identically to all major nations.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None (`Content-Length: 0`)

### Path & Query Parameters

| Name | In | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faction` | Path | `string` | Yes | Major nation name (`Germany`, `Britain`, `Soviet`, `USA`, `Japan`) |
| `level` | Path | `number` | Yes | Target nation level to claim (e.g. `8`) |
| `new` | Query | *(flag)* | Recommended | Valueless query flag `?new` sent by the official client |

### Response (`200 OK`)

```json
{
  "cards": [],
  "diamonds": 0,
  "drafts": 0,
  "dust": 0,
  "gold": 0,
  "gold_cards": [],
  "items": [
    "avatar_feldgrau"
  ],
  "packs": [],
  "reason": "national_level_reward",
  "resources": 0
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `reason` | `string` | Reward reason (`"national_level_reward"`) |
| `cards` | `unknown[]` | Granted standard cards |
| `gold_cards` | `unknown[]` | Granted gold cards |
| `items` | `string[]` | Granted cosmetic item IDs (e.g. `"avatar_feldgrau"`) |
| `packs` | `unknown[]` | Granted card packs |
| `gold` | `number` | Granted gold |
| `diamonds` | `number` | Granted diamonds |
| `dust` | `number` | Granted dust |
| `drafts` | `number` | Granted draft tickets |
| `resources` | `number` | Additional resource delta |

---

## Get Player Basic Info & Public Profile

<ApiBadge method="GET" /> `/players/{player_id}`  
<ApiBadge method="GET" /> `/players/{player_id}/profile`

> Retrieves a player's basic callsign/tag or public profile (avatar, medals, and ribbons).

### `GET /players/{player_id}` Response (`200 OK`)

```json
{
  "player_id": 10000001,
  "player_name": "Commander",
  "player_tag": 1234
}
```

### `GET /players/{player_id}/profile` Response (`200 OK`)

```json
{
  "avatar": "avatar_default",
  "medals": [],
  "player_name": "Commander",
  "player_tag": 1234,
  "ribbons": []
}
```

---

## Client Diagnostic Logger

<ApiBadge method="POST" /> `/players/{player_id}/logger`

> Submits client diagnostic or error logs. Requires `Authorization: JWT <jwt>` and returns `200 OK`.
