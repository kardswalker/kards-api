# Draft

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: All endpoints require `Authorization: JWT <jwt>`

---

## Get Draft Config & Reward Tiers (Verified)

<ApiBadge method="GET" /> `/draft/`

> Retrieves the Draft (Arena) gold entry cost and reward tiers for 0–7 wins (advertised as `endpoints.draft` in `GET /`).

### Response (`200 OK`)

```json
{
  "cost": 150,
  "rewards": [
    { "gold_max": 0, "gold_min": 0, "packs": 1, "random": 1, "wins": 0 },
    { "gold_max": 0, "gold_min": 0, "packs": 1, "random": 1, "wins": 1 },
    { "gold_max": 2, "gold_min": 2, "packs": 1, "random": 1, "wins": 2 },
    { "gold_max": 4, "gold_min": 4, "packs": 1, "random": 1, "wins": 3 },
    { "gold_max": 6, "gold_min": 6, "packs": 1, "random": 1, "wins": 4 },
    { "gold_max": 9, "gold_min": 9, "packs": 1, "random": 1, "wins": 5 },
    { "gold_max": 15, "gold_min": 15, "packs": 1, "random": 1, "wins": 6 },
    { "gold_max": 18, "gold_min": 18, "packs": 1, "random": 2, "wins": 7 }
  ]
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `cost` | `number` | Gold entry fee per draft run (`150`) |
| `rewards` | `DraftRewardTier[]` | Reward tiers by `wins` (`0`–`7`), including `gold_min`/`gold_max`, `packs`, and `random` bonus reward count |

---

## Get Player Draft State (Verified)

<ApiBadge method="GET" /> `/draft/{player_id}`

> Retrieves the player's current Draft (Arena) run state, win/loss record, and drafted card progress (advertised as `endpoints.my_draft` in `GET /`).

### Path Parameters

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | Yes | Numeric player profile ID |

### Response (`200 OK`)

Observed response when no draft run is active:

```json
{
  "cards": {
    "card_count": 0,
    "total_cards": 40
  },
  "losses": 0,
  "status": "none",
  "wins": 0
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `status` | `string` | Draft run status (`"none"` when idle; `"drafting"`, `"active"`, `"reward"` during a run) |
| `wins` | `number` | Wins in the current draft run |
| `losses` | `number` | Losses in the current draft run |
| `cards.card_count` | `number` | Number of cards drafted so far |
| `cards.total_cards` | `number` | Target total cards in a draft deck (`40`) |

---

## Other Draft Routes (Reference-Based)

::: info Reference-Based
The base draft routes are confirmed in `GET /` (`endpoints.draft` = `/draft/` and `endpoints.my_draft` = `/draft/<player_id>`). The remaining write/pick endpoints below are compiled from `comet` and `fyserver` references and await live draft captures.
:::

| Method | Path | Description |
| :--- | :--- | :--- |
| <ApiBadge method="POST" /> | `/draft/{player_id}` | Start a new draft run (consuming a ticket or gold) |
| <ApiBadge method="DELETE" /> | `/draft/{player_id}` | Retire current draft run and claim rewards |
| <ApiBadge method="GET" /> | `/draft/{player_id}/deck` | Get current draft deck (factions and card list) |
| <ApiBadge method="POST" /> | `/draft/{player_id}/deck/create` | Draft pick step (faction selection / card picks) |
