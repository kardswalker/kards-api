# Auth & Session

## Login / Create Session

<ApiBadge method="POST" /> `/session`

> Authenticates the client and initializes a session immediately after `GET /`. Supports device-identifier (`device_id`) auto-login; if the device identifier is not bound to any account (and `automatic_account_creation` is `true`), a new KARDS account is created automatically. On success, it issues an RS256-signed JWT (valid for 24 hours) along with the player's profile, sub-resource URLs, progression stats, and stringified `server_options` (including the WebSocket endpoint URL).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: None required (this endpoint issues the `jwt` session token)
- **Rate Limit**: TBD

## Request Headers

| Header | Type | Required | Example / Notes |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | Yes | `kards.live.1939api.com` |
| `Content-Type` | `string` | Yes | `application/json` |
| `Accept` | `string` | Recommended | `application/json` |
| `Accept-Encoding` | `string` | Recommended | `deflate, gzip` |
| `X-Api-Key` | `string` | Recommended | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | Recommended | Official UE5 client string; see [Headers & Response Format](/en/guide/conventions) |

## Request Body (`SessionLoginRequest`)

Illustrative `provider: "device_id"` login payload with sensitive identifiers redacted:

```json
{
  "provider": "device_id",
  "provider_details": {
    "payment_provider": "XSOLLA"
  },
  "client_type": "UE5",
  "build": "Kards 1.61.27589.launcher",
  "platform_type": "Windows",
  "app_guid": "Kards",
  "version": "Kards 1.61.27589.launcher",
  "platform_info": "{\"device_profile\":\"Windows\",\"cpu_vendor\":\"GenuineIntel\",\"cpu_brand\":\"Intel(R) Core(TM) i7\",\"gpu_brand\":\"NVIDIA GeForce GTX 1060 6GB\",\"num_cores_physical\":8,\"num_cores_logical\":16,\"physical_memory_gb\":16,\"hash\":\"<REDACTED_HARDWARE_HASH>\",\"locale\":\"en-US\"}",
  "platform_version": "Windows 10 (22H2) [10.0.19045.6466] ",
  "account_linking": "",
  "language": "zh-Hans",
  "automatic_account_creation": true,
  "username": "device:Windows-<REDACTED_DEVICE_ID>",
  "password": "<REDACTED_DEVICE_PASSWORD>"
}
```

### Top-Level Request Fields

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `provider` | `string` | Yes | Authentication provider, e.g. `"device_id"` (other providers such as Steam/email TBD) |
| `provider_details` | `object` | No | Provider metadata, e.g. `{"payment_provider": "XSOLLA"}` |
| `client_type` | `string` | Yes | Client engine type, e.g. `"UE5"` |
| `build` | `string` | Yes | Client build & channel string, e.g. `"Kards 1.61.27589.launcher"` |
| `version` | `string` | Yes | Client version string (matches `build` in observed captures) |
| `app_guid` | `string` | Yes | Application identifier, `"Kards"` |
| `platform_type` | `string` | Yes | OS platform name, e.g. `"Windows"` |
| `platform_version` | `string` | Yes | Detailed OS version string |
| `platform_info` | `string` | Yes | **Stringified JSON** containing hardware and locale telemetry (see table below) |
| `account_linking` | `string` | No | Account-linking token/parameter; empty string `""` for standard login |
| `language` | `string` | Recommended | Client UI locale code, e.g. `"zh-Hans"` |
| `automatic_account_creation` | `boolean` | No | Automatically creates a new KARDS account if the device identifier is not bound to any account (`true`) |
| `username` | `string` | Yes | Formatted as `device:<device_id>` under `device_id` provider |
| `password` | `string` | Yes | Device credential (`device_password`) |

::: info Windows `device_id` Auto-Login Mechanism
On the Windows client, `provider: "device_id"` works as follows:
- `device_id` and `device_password` are read from the Windows Registry key `HKEY_CURRENT_USER\SOFTWARE\Kards`.
- They are **local device identifiers/credentials**, not encrypted forms of a player's KARDS email or password.
- If the device identifier is not bound to any account (and `automatic_account_creation` is `true`), the server automatically creates a new KARDS account (`player_name` defaults to `"<anon>"` before a callsign is set); players can also bind an existing KARDS account to this device identifier or log in via other providers.
:::

### Parsed `platform_info` Fields

`platform_info` is a JSON-encoded string that parses into:

| Field | Type | Description |
| :--- | :--- | :--- |
| `device_profile` | `string` | Device profile name, e.g. `"Windows"` |
| `cpu_vendor` | `string` | CPU vendor string, e.g. `"GenuineIntel"` |
| `cpu_brand` | `string` | CPU model string |
| `gpu_brand` | `string` | GPU model string |
| `num_cores_physical` | `number` | Physical CPU core count |
| `num_cores_logical` | `number` | Logical CPU thread count |
| `physical_memory_gb` | `number` | System RAM in GB |
| `hash` | `string` | Hardware fingerprint hash |
| `locale` | `string` | System locale, e.g. `"en-US"` |

## Response (`200 OK`)

Returns a top-level JSON object directly. The sample below is redacted and trims `server_options` for readability (in live responses, `server_options` is a large stringified JSON blob):

```json
{
  "8_day_rewards": {
    "1": { "data": { "itemType": "diamonds" }, "qty": 10 },
    "2": { "data": { "itemType": "gold" }, "qty": 300 }
  },
  "achievements_url": "https://kards.live.1939api.com/players/<player_id>/achievements",
  "britain_level": 0,
  "britain_level_claimed": 0,
  "britain_xp": 0,
  "cards_blacklist": [
    {
      "card_type": "card_unit_8th_cavalry_regiment",
      "end_date": "2026-03-08T11:00:00"
    }
  ],
  "claimable_crate_level": 0,
  "client_id": 10000002,
  "currency": "USD",
  "dailymissions_url": "https://kards.live.1939api.com/players/<player_id>/dailymissions",
  "decks_url": "https://kards.live.1939api.com/players/<player_id>/decks",
  "diamonds": 0,
  "double_xp_end_date": "0001-01-01T00:00:00Z",
  "draft_admissions": 0,
  "dust": 0,
  "email": null,
  "email_reward_received": false,
  "email_verified": false,
  "germany_level": 0,
  "germany_level_claimed": 0,
  "germany_xp": 0,
  "gold": 0,
  "has_been_officer": false,
  "heartbeat_url": "https://kards.live.1939api.com/players/<player_id>/heartbeat",
  "is_officer": false,
  "is_online": true,
  "japan_level": 0,
  "japan_level_claimed": 0,
  "japan_xp": 0,
  "jti": "<REDACTED_JTI>",
  "jwt": "<REDACTED_JWT>",
  "last_crate_claimed_date": "2026-12-02T07:44:28.617291Z",
  "last_daily_mission_cancel": null,
  "last_daily_mission_renewal": null,
  "last_logon_date": "2026-12-02T07:44:28.608841Z",
  "launch_messages": [],
  "library_url": "https://kards.live.1939api.com/players/<player_id>/library",
  "locale": "zh-hans",
  "login_rewards_type": 0,
  "misc": {
    "createDate": "2026-12-02T07:44:28.608841Z"
  },
  "new_cards": [],
  "new_player_login_reward": {
    "day": 0,
    "reset": "2026-11-02 07:44:28",
    "seconds": -2592000
  },
  "online_flag": true,
  "packs_url": "https://kards.live.1939api.com/players/<player_id>/packs",
  "player_id": 10000001,
  "player_name": "<anon>",
  "player_tag": 0,
  "rewards": [],
  "season_end": "2027-01-01T00:00:00Z",
  "season_id": 95,
  "season_wins": 0,
  "server_options": "{\"websocketurl\":\"wss://ws.live.1939api.com/ws\",\"versions\":[\"Kards 1.61\",\"Kards 1.62\"]}",
  "server_time": "2026.12.02-07.44.29",
  "show_eula": true,
  "soviet_level": 0,
  "soviet_level_claimed": 0,
  "soviet_xp": 0,
  "stars": 0,
  "tutorials_done": 0,
  "tutorials_finished": [],
  "usa_level": 0,
  "usa_level_claimed": 0,
  "usa_xp": 0,
  "user_id": 10000000
}
```

### 1. Session & Account Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `jwt` | `string` | RS256-signed JWT session token (**24-hour** lifetime) |
| `jti` | `string` | Session JWT ID matching the `jti` claim inside `jwt` |
| `user_id` | `number` | Numeric user account ID |
| `player_id` | `number` | Numeric player profile ID (used in `/players/<player_id>/...` URLs) |
| `client_id` | `number` | Numeric client/device ID |
| `player_name` | `string` | Player callsign (`"<anon>"` for newly created anonymous accounts) |
| `player_tag` | `number` | Numeric player tag (`0` when unset) |
| `email` | `string \| null` | Bound email address |
| `email_verified` | `boolean` | Whether the email is verified |
| `email_reward_received` | `boolean` | Whether the email-binding reward was claimed |
| `linker_account` | `string \| null` (optional) | Bound KARDS email account (returned only when the account is linked) |
| `locale` | `string` | Account locale code (lowercase, e.g. `"zh-hans"`) |
| `currency` | `string` | Store currency code, e.g. `"USD"` |
| `is_online` | `boolean` | Online status flag |
| `online_flag` | `boolean` | Online flag |
| `show_eula` | `boolean` | Whether to display the EULA prompt |
| `server_time` | `string` | Server timestamp formatted as `YYYY.MM.DD-HH.MM.SS` |
| `last_logon_date` | `string` | Last login timestamp (ISO 8601 UTC) |
| `last_crate_claimed_date` | `string` | Last crate claim timestamp (ISO 8601 UTC) |
| `last_daily_mission_cancel` | `string \| null` | Last daily mission cancellation timestamp |
| `last_daily_mission_renewal` | `string \| null` | Last daily mission renewal timestamp |
| `misc` | `object` | Additional metadata such as `createDate` and `mktOptOut` (marketing opt-out flag, e.g. `1`) |

### 2. JWT Payload Claims (`RS256`)

Decoding the middle segment of `jwt` yields the following claims (`exp - iat = 86400` seconds = **24 hours**):

| Claim | Type | Description |
| :--- | :--- | :--- |
| `user_name` | `string` | Login username; `device:Windows-<device_id>` before linking, or `linker:<email>` after linking a KARDS email account (`provider` remains `"device"` and `external_id` remains `Windows-<device_id>`) |
| `user_id` | `number` | User account ID |
| `identity_id` | `number` | Identity record ID |
| `provider` | `string` | Auth provider name (e.g., `"device"`) |
| `external_id` | `string` | External provider identifier (e.g., `Windows-<device_id>`) |
| `payment` | `string` | Payment provider availability (e.g., `"notavailable"`) |
| `roles` | `string[]` | Assigned role names |
| `iat` | `number` | Issued-at Unix timestamp (seconds) |
| `exp` | `number` | Expiration Unix timestamp (`iat + 86400`) |
| `jti` | `string` | Unique JWT identifier |
| `iss` | `string` | Issuer (`"kards-backend"`) |
| `tier` | `string` | Backend environment tier (e.g., `"LIVE"`) |
| `language` | `string` | Locale code (e.g., `"zh-Hans"`) |
| `client_id` | `number` | Client ID |
| `player_id` | `number` | Player profile ID |

### 3. Player Sub-Resource URLs

| Field | Description |
| :--- | :--- |
| `achievements_url` | Player achievements (`/players/<player_id>/achievements`) |
| `dailymissions_url` | Daily missions (`/players/<player_id>/dailymissions`) |
| `decks_url` | Player decks (`/players/<player_id>/decks`) |
| `heartbeat_url` | Player heartbeat (`/players/<player_id>/heartbeat`) |
| `library_url` | Card collection library (`/players/<player_id>/library`) |
| `packs_url` | Unopened card packs (`/players/<player_id>/packs`) |

### 4. Economy, Season & Nation Progression

| Field | Type | Description |
| :--- | :--- | :--- |
| `gold` | `number` | Gold balance |
| `diamonds` | `number` | Diamonds balance |
| `dust` | `number` | Wildcard / crafting dust balance |
| `draft_admissions` | `number` | Draft (arena) tickets balance |
| `stars` | `number` | Ranked ladder stars |
| `is_officer` / `has_been_officer` | `boolean` | Current / historical Officer Club status |
| `claimable_crate_level` | `number` | Claimable supply crate level |
| `double_xp_end_date` | `string` | Double XP expiration (`"0001-01-01T00:00:00Z"` when inactive) |
| `season_id` | `number` | Current ranked season ID |
| `season_end` | `string` | Current season end timestamp (ISO 8601 UTC) |
| `season_wins` | `number` | Wins in the current season |
| `<nation>_level` | `number` | Nation level (`britain`, `germany`, `japan`, `soviet`, `usa`) |
| `<nation>_level_claimed` | `number` | Highest claimed reward level for that nation |
| `<nation>_xp` | `number` | Current XP for that nation |
| `tutorials_done` | `number` | Completed tutorial count |
| `tutorials_finished` | `string[]` | Finished tutorial identifiers (e.g. `["unlocking_germany_1", "germany_cards_rewarded", "tutorial_skip"]`) |

### 5. Rewards & Client State

| Field | Type | Description |
| :--- | :--- | :--- |
| `8_day_rewards` | `Record<string, object>` | New-player 8-day login reward schedule (`"1"`–`"8"`) |
| `new_player_login_reward` | `object` | New-player login reward state (`day`, `reset`, `seconds`) |
| `login_rewards_type` | `number` | Login reward type enum |
| `rewards` | `unknown[]` | Pending claimable rewards |
| `new_cards` | `string[]` | Newly acquired card type IDs to highlight (e.g. `["card_unit_1st_infantry_regiment"]`) |
| `cards_blacklist` | `Array<{ card_type: string; end_date: string }>` | Temporarily disabled cards and end timestamps |
| `launch_messages` | `unknown[]` | Startup announcements |
| `decks` | `{ headers: DeckSummary[] }` (optional) | Player's existing deck summary list (matches `DeckSummary` in `GET /players/<player_id>/decks`) |
| `all_knockout_tourneys` | `KnockoutTourney[]` (optional) | All knockout tournament events (`id`, `name`, `start_date`, `end_date`, `rules_json_str`) |
| `current_knockout_tourney` | `KnockoutTourney \| null` (optional) | Currently active knockout tournament |
| `current_mini_sit_n_go` | `MiniSitNGo \| null` (optional) | Current Skirmish event (`id`, `name`, `end_date`, `hasWon`, `rules_json_str`) |

### 6. Key `server_options` Settings

`server_options` is a **stringified JSON object** that must be parsed with `JSON.parse()`. Key entries include:

| Key | Type | Description |
| :--- | :--- | :--- |
| `websocketurl` | `string` | **WebSocket endpoint URL**: `wss://ws.live.1939api.com/ws` |
| `versions` | `string[]` | Supported client version list |
| `battle_wait_time` | `number` | Matchmaking wait timeout (seconds) |
| `idel_disconnect_minutes` | `number` | Idle disconnect threshold in minutes (note the `idel` spelling) |
| `draft_card_limits` | `{ blacklist: string[]; whitelist: string[] }` | Draft card pool blacklist and whitelist |
| `reserve_changes` | `Array<{ due_date: string; coming_back: string[]; to_be_reserved: string[] }>` | Upcoming reserve-pool rotation schedule |
| `locked_cards` | `Array<{ cards: string[]; unlock_date: string }>` | Cards locked until a scheduled unlock timestamp |
| `front_page_data` | `Record<string, object[]>` | Localized home-screen banners and tiles |

## Error Responses

When `automatic_account_creation` is set to `false` and the client attempts to log in with an unbound `device_id`, the server returns `404 Not Found`:

```json
{
  "error": {
    "code": "user_error",
    "description": "USER_NOT_FOUND"
  },
  "message": "Not Found",
  "status_code": 404
}
```

| HTTP Status | `error.code` | `error.description` | Description |
| :--- | :--- | :--- | :--- |
| `404` | `user_error` | `USER_NOT_FOUND` | The `device_id` is not bound to any KARDS account and `automatic_account_creation` is `false` |

See [Error Codes](/en/guide/errors) for the shared error envelope and standard HTTP status codes.

## Notes

- **Double-encoded JSON**: Both `platform_info` (request) and `server_options` (response) are JSON strings that require `JSON.stringify` / `JSON.parse`.
- **Timestamp Formats**: Top-level `server_time` in `POST /session` uses dot-separated format (`YYYY.MM.DD-HH.MM.SS`), whereas `GET /` `server_time` and fields like `last_logon_date` / `season_end` use ISO 8601 UTC.
- **Redaction**: Always redact `jwt`, `jti`, `username` (`device_id`), `password` (`device_password`), `user_id`, `player_id`, and `platform_info.hash` in public logs or examples.

## Examples

::: code-group

```bash [cURL]
curl -X POST "https://kards.live.1939api.com/session" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher" \
  -d '{
    "provider": "device_id",
    "provider_details": { "payment_provider": "XSOLLA" },
    "client_type": "UE5",
    "build": "Kards 1.61.27589.launcher",
    "platform_type": "Windows",
    "app_guid": "Kards",
    "version": "Kards 1.61.27589.launcher",
    "platform_info": "{\"device_profile\":\"Windows\",\"hash\":\"<REDACTED_HARDWARE_HASH>\",\"locale\":\"en-US\"}",
    "platform_version": "Windows 10 (22H2) [10.0.19045.6466] ",
    "account_linking": "",
    "language": "zh-Hans",
    "automatic_account_creation": true,
    "username": "device:Windows-<REDACTED_DEVICE_ID>",
    "password": "<REDACTED_DEVICE_PASSWORD>"
  }'
```

```python [Python]
import json
import os
import requests

url = "https://kards.live.1939api.com/session"
headers = {
    "Accept": "application/json",
    "Content-Type": "application/json",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}
payload = {
    "provider": "device_id",
    "provider_details": {"payment_provider": "XSOLLA"},
    "client_type": "UE5",
    "build": "Kards 1.61.27589.launcher",
    "platform_type": "Windows",
    "app_guid": "Kards",
    "version": "Kards 1.61.27589.launcher",
    "platform_info": json.dumps({
        "device_profile": "Windows",
        "hash": os.environ["KARDS_HW_HASH"],
        "locale": "en-US",
    }),
    "platform_version": "Windows 10 (22H2) [10.0.19045.6466] ",
    "account_linking": "",
    "language": "zh-Hans",
    "automatic_account_creation": True,
    "username": os.environ["KARDS_DEVICE_USERNAME"],
    "password": os.environ["KARDS_DEVICE_PASSWORD"],
}

resp = requests.post(url, headers=headers, json=payload, timeout=10)
resp.raise_for_status()
session = resp.json()
server_options = json.loads(session["server_options"])
print("WebSocket URL:", server_options.get("websocketurl"))
```

```ts [TypeScript]
const response = await fetch('https://kards.live.1939api.com/session', {
  method: 'POST',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
  },
  body: JSON.stringify({
    provider: 'device_id',
    provider_details: { payment_provider: 'XSOLLA' },
    client_type: 'UE5',
    build: 'Kards 1.61.27589.launcher',
    platform_type: 'Windows',
    app_guid: 'Kards',
    version: 'Kards 1.61.27589.launcher',
    platform_info: JSON.stringify({
      device_profile: 'Windows',
      hash: process.env.KARDS_HW_HASH ?? '<REDACTED_HARDWARE_HASH>',
      locale: 'en-US'
    }),
    platform_version: 'Windows 10 (22H2) [10.0.19045.6466] ',
    account_linking: '',
    language: 'zh-Hans',
    automatic_account_creation: true,
    username: process.env.KARDS_DEVICE_USERNAME,
    password: process.env.KARDS_DEVICE_PASSWORD
  })
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const session = await response.json()
const serverOptions = JSON.parse(session.server_options)
console.log('WebSocket URL:', serverOptions.websocketurl)
```

:::

---

## Account Linking & Existing Account Login

<ApiBadge method="PUT" /> `/session`

> Creates and binds a new KARDS email/password account to the currently authenticated device session (e.g. a `device_id` login), or links/switches the current device session to an **existing** KARDS email/password account.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Content-Type**: `application/json`

### Request Body (`SessionLinkAccountRequest`)

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `action` | `string` | Yes | Action type: `"create_new_link"` (register & bind a new email account) or `"link_two_accounts"` (link & switch to an existing email account) |
| `linker_username` | `string` | Yes | KARDS account email address |
| `linker_password` | `string` | Yes | KARDS account password |

::: code-group

```json [Create & Bind (create_new_link)]
{
  "action": "create_new_link",
  "linker_username": "player@example.com",
  "linker_password": "<REDACTED_PASSWORD>"
}
```

```json [Link Existing Account (link_two_accounts)]
{
  "action": "link_two_accounts",
  "linker_username": "player@example.com",
  "linker_password": "<REDACTED_PASSWORD>"
}
```

:::

### Response (`200 OK`)

::: warning Non-JSON Response
On success, this endpoint returns **plain text** (`Content-Type: text/html; charset=utf-8`) rather than JSON:
:::

- For `action: "create_new_link"`:

```text
CREATE:OK
```

- For `action: "link_two_accounts"`:

```text
LINK:OK
```

### Post-Link Session Refresh Flow

Immediately after `PUT /session` returns `LINK:OK`, the client calls `POST /session` again with the same `device_id` to load the linked account's profile and refreshed JWT:
- In the new JWT payload, `user_name` changes from `device:Windows-<device_id>` to `linker:<email>` (while `provider` stays `"device"` and `external_id` stays `Windows-<device_id>`).
- The top-level response includes `linker_account` (the bound email address), and for accounts with existing decks/events it also includes `decks` (`{ headers: DeckSummary[] }`), `all_knockout_tourneys`, `current_knockout_tourney`, and `current_mini_sit_n_go`.
