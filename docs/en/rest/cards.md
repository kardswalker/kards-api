# Cards & Decks

This module covers the player's card collection and unopened packs (verified via live captures), alongside deck CRUD endpoints (documented from reverse-engineered server references).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: All endpoints require `Authorization: JWT <jwt>`

---

## Get Player Card Library

<ApiBadge method="GET" /> `/players/{player_id}/library`

> Retrieves the player's card collection and newly acquired cards (advertised as `library_url` in `POST /session`).

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID |

### Response (`200 OK`)

Redacted live response example (on a brand-new account with no cards yet, both `cards` and `new_cards` are `[]`):

```json
{
  "cards": [
    {
      "card_type": "2R",
      "count": 2,
      "gold_card_count": 0,
      "player_id": 10000001,
      "recently_crafted_count": 0
    },
    {
      "card_type": "44",
      "count": 3,
      "gold_card_count": 0,
      "player_id": 10000001,
      "recently_crafted_count": 0
    }
  ],
  "new_cards": [
    "card_unit_stug_iii",
    "card_unit_panzer_38_t",
    "card_unit_tiger_i"
  ]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `cards` | `PlayerLibraryCard[]` | Owned card entries (`[]` when no cards are owned yet) |
| `new_cards` | `string[]` | Newly acquired full card type IDs pending UI highlight (cleared via [`PUT /players/{player_id}`](/en/rest/player#update-player-state-telemetry-events) with `action: "remove-new-cards"` after inspection) |

#### Card Entry Fields (`PlayerLibraryCard`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `card_type` | `string` | 2-character compact card code (e.g. `"2R"`, `"44"`, `"fX"`, matching deck import codes; note that `new_cards` uses full card IDs such as `"card_unit_panzer_38_t"`) |
| `count` | `number` | Number of standard copies owned |
| `gold_card_count` | `number` | Number of gold (foil) copies owned |
| `player_id` | `number` | Owner player profile ID |
| `recently_crafted_count` | `number` | Recently crafted count (typically used for full-value disenchant/undo windows) |

---

## Convert Card to Gold

<ApiBadge method="PUT" /> `/players/{player_id}/library`

> Converts/upgrades a standard card into a gold (foil) edition.

### Request Body

```json
{
  "action": "convert_to_gold_card",
  "value": "card_unit_panzer_38_t"
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `action` | `string` | Yes | Fixed `"convert_to_gold_card"` |
| `value` | `string` | Yes | Full card type ID (e.g. `"card_unit_panzer_38_t"`) |

### Response (`200 OK`)

Returns `{}` (or a detailed receipt containing `card_type`, `converted`, `gold_card_count`, `gold`, `cost`, and `request_id`).

---

## Get Unopened Packs

<ApiBadge method="GET" /> `/players/{player_id}/packs`

> Retrieves the player's unopened card packs (advertised as `packs_url` in `POST /session`).

### Response (`200 OK`)

Returns a top-level **JSON array** directly (`PlayerPack[]`, or `[]` when no packs are pending):

```json
[
  {
    "card_set": "5|Core",
    "create_date": "2026-12-02T13:37:46.692524Z",
    "date_opened": null,
    "details": null,
    "id": 200000001,
    "modify_date": "2026-12-02T13:37:46.692524Z",
    "player_id": 10000001
  }
]
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `number` | Pack instance ID (passed to `PUT /players/{player_id}/packs` when opening) |
| `player_id` | `number` | Owner player profile ID |
| `card_set` | `string` | Pack size & set formatted as `"<cardCount>\|<cardSet>"` (e.g. `"5\|Core"`) |
| `create_date` / `modify_date` | `string` | Creation and modification timestamps (ISO 8601 UTC) |
| `date_opened` | `string \| null` | Opened timestamp (`null` while unopened) |
| `details` | `unknown \| null` | Optional metadata |

---

## Open Card Pack

<ApiBadge method="PUT" /> `/players/{player_id}/packs`

> Opens an unopened card pack and returns the drawn cards along with any duplicate dust yielded.

### Request Body

```json
{
  "id": 0
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Pack type or pack instance ID (from `GET /players/{player_id}/packs`) |

### Response (`200 OK`)

```json
{
  "cards": [
    {
      "card_name": "card_unit_panzer_38_t",
      "dust": 0,
      "is_gold_card": false,
      "new_card": true,
      "recycled": false
    }
  ],
  "total_dust": 0
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `cards` | `PackOpenedCard[]` | Drawn cards (`card_name`, `dust`, `is_gold_card`, `new_card`, `recycled`) |
| `total_dust` | `number` | Total dust converted from duplicate cards |

---

## Deck Management

### List Player Decks

<ApiBadge method="GET" /> `/players/{player_id}/decks`  
<ApiBadge method="GET" /> `/players/{player_id}/decks/{deck_id}`

> Retrieves the player's deck summaries (`DeckSummary[]`); calling `/decks/0` also returns the full list of decks.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `number` | Numeric deck ID |
| `player_id` | `number` | Owner player ID |
| `name` | `string` | Deck title |
| `main_faction` | `string` | Primary nation (`Germany`, `Britain`, `Soviet`, `USA`, `Japan`) |
| `ally_faction` | `string` | Ally nation |
| `card_back` | `string` | Equipped cardback identifier |
| `deck_code` | `string` | Deck import/export code string |
| `favorite` | `boolean` | Favorite flag |
| `last_played` / `create_date` / `modify_date` | `string` | ISO 8601 timestamps |

### Create Deck

<ApiBadge method="POST" /> `/players/{player_id}/decks`

- **Request Body**: `{ "name": "New Deck", "main_faction": "Germany", "ally_faction": "Japan", "deck_code": "%%13|..." }`
- **Response (`200 OK`)**: Returns the created `DeckSummary` object.

### Update Deck Cards

<ApiBadge method="PUT" /> `/players/{player_id}/decks/{deck_id}`

- **Request Body**: `{ "action": "fill", "deck_code": "%%13|..." }`
- **Response (`200 OK`)**: Replaces the deck's `deck_code` card list.

### Deck Quick Metadata Actions

<ApiBadge method="PUT" /> `/players/{player_id}/decks`

- **Request Body**: `{ "id": 10001, "action": "rename" | "change_card_back" | "make_favorite", "name": "..." }`
  - `action: "rename"`: `name` holds the new deck title
  - `action: "change_card_back"`: `name` holds the new cardback ID (e.g. `"cardback_starter_german"`)
  - `action: "make_favorite"`: toggles or sets the deck's favorite state (`name` omitted)
- **Response (`201 Created`)**: Returns `null`.

### Delete & Preset Decks

- <ApiBadge method="DELETE" /> `/players/{player_id}/decks/{deck_id}` — Deletes a deck (`200 OK`)
- <ApiBadge method="GET" /> `/items/decks/{deck_name}` — Retrieves a preset/starter deck by key (e.g. `deck_usa_its_raining_men`); returns the plain-text deck import code directly (e.g. `%%5a|DBbCbpcxfGj4j8vOy2y7yxyzzx;d4ggohrcv7vUy5y9yBys;bKxY;~;;;|ce1j`)
