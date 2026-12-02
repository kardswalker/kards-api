# Store & Events

## Get Store Offers

<ApiBadge method="GET" /> `/store/v2/`

> Retrieves in-game store offer groups, pricing (gold, diamonds, and real-money currency), purchase limits, and timed promotions. This endpoint is also advertised under `endpoints.view_offers` in `GET /`.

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

## Query Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `provider` | `string` | Recommended | `xsolla` | Payment provider identifier matching `provider_details.payment_provider` in `POST /session` |

## Response (`200 OK`)

Returns a top-level JSON object directly (trimmed below for readability; see [StoreOffersResponse](/en/reference/models#store-offers-storeoffersresponse)):

```json
{
  "alwaysFeatured": {
    "endDate": "2099-01-01T00:00:00",
    "group": 1,
    "groupId": -1,
    "hidden": null,
    "offers": [
      {
        "adContext": null,
        "bonus": null,
        "bonusItems": null,
        "checkoutId": null,
        "description": "...",
        "diamonds": 1200,
        "discount": null,
        "endDate": null,
        "entitlementName": null,
        "fulfilAfter": null,
        "gold": null,
        "items": [
          {
            "data": {
              "cardCount": 7,
              "cardSet": "OceaniaStorm",
              "faction": null,
              "guaranteedGoldCards": 0,
              "itemType": "pack",
              "packId": null,
              "packIds": null,
              "rarityMin": {}
            },
            "qty": 30
          }
        ],
        "limit": 20,
        "mainImage": "https://d3t4xohaeg8xj9.cloudfront.net/kards/store/offer/offer_30_oceania_storm_officer_packs/oceaniastormofficer30.jpg",
        "offerId": 6846150,
        "offerName": "offer_30_oceania_storm_officer_packs",
        "priority": 5,
        "purchased": null,
        "real": null,
        "slotType": null,
        "slotValue": null,
        "smallThumb": "https://d3t4xohaeg8xj9.cloudfront.net/kards/",
        "startDate": null,
        "thumbnail": "https://d3t4xohaeg8xj9.cloudfront.net/kards/store/offer/offer_30_oceania_storm_officer_packs/oceaniastormofficer30.jpg",
        "timed": null,
        "title": "30 个澳新风暴军官卡包"
      }
    ],
    "startDate": "2018-01-01T00:00:00"
  },
  "currency": "USD",
  "groups": [
    {
      "endDate": "2099-01-01T00:00:00",
      "group": 5,
      "groupId": 27,
      "hidden": null,
      "offers": [
        {
          "bonusItems": [{ "data": { "itemType": "diamonds" }, "qty": 10 }],
          "diamonds": null,
          "gold": null,
          "items": [{ "data": { "itemType": "diamonds" }, "qty": 48 }],
          "offerId": 16566,
          "offerName": "diamonds_s",
          "real": 4.99,
          "title": "48钻石"
        }
      ],
      "startDate": "2023-04-19T00:00:00"
    }
  ],
  "message": "Offers for 2026-12-02T07:44:34",
  "status": 200,
  "ts": 1796197474
}
```

### Top-Level Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `alwaysFeatured` | `StoreGroup` | Always-featured store group |
| `currency` | `string` | Real-money currency code (e.g. `"USD"`) |
| `groups` | `StoreGroup[]` | Array of store offer groups |
| `message` | `string` | Server status message (e.g. `"Offers for 2026-12-02T07:44:34"`) |
| `status` | `number` | Status code (`200` on success) |
| `ts` | `number` | Server generation Unix timestamp (seconds) |

### Group Fields (`StoreGroup`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `group` | `number` | Store category index (observed: `1` featured/bundles, `2` cosmetics/decks, `3` daily cards, `4` packs, `5` diamonds, `6` monthly battle pass, `7` multi-month pass, `11` campaigns, `12` tickets/medkits) |
| `groupId` | `number` | Group identifier (`-1` for baseline/system groups) |
| `startDate` / `endDate` | `string` | Active window (`YYYY-MM-DDTHH:MM:SS`) |
| `hidden` | `boolean \| null` | Whether the group is hidden from main tabs |
| `offers` | `StoreOffer[]` | Offers in this group |

### Offer Fields (`StoreOffer`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `offerId` | `number` | Numeric offer ID (used in `kards:shop:open:<offerId>` and transactions) |
| `offerName` | `string` | Unique offer key |
| `title` / `description` | `string \| null` | Localized title and description (`null` for some daily card offers) |
| `diamonds` | `number \| null` | Price in diamonds |
| `gold` | `number \| null` | Price in gold |
| `real` | `number \| null` | Real-money price in `currency` |
| `discount` | `number \| null` | Discount metadata |
| `bonus` | `boolean \| null` | Bonus/free slot indicator |
| `bonusItems` | `StoreOfferItem[] \| null` | Bonus items included with the offer |
| `items` | `StoreOfferItem[]` | Granted items (`data.itemType` includes `pack`, `diamonds`, `card`, `deck`, `prop`, `avatar`, `emote`, `cardback`, `campaign`, `bp`, `token`, `draft`, `medkit`, etc.) |
| `limit` / `purchased` | `number \| null` | Purchase cap and user's purchased count |
| `priority` | `number \| null` | Sort priority |
| `slotType` | `string \| null` | Badge/slot tag (`most_popular`, `just_released`, `exclusive_deal`, `top_seller`, `best_value`, `boost_deck`, `special`) |
| `timed` | `boolean \| null` | Whether the offer is time-limited |
| `fulfilAfter` | `string \| null` | Pre-order fulfillment timestamp |
| `mainImage` / `thumbnail` / `smallThumb` | `string` | Image asset URLs |

### Errors

See [Error Codes](/en/guide/errors) for standard HTTP status codes and error envelope format.

## Notes

- **Double-Slash Path Quirk**: The official client sends `GET //store/v2/?provider=xsolla` (with a leading double slash); documented here under the canonical `/store/v2/` path.
- **Unicode Escapes**: Localized strings are transmitted as standard JSON `\uXXXX` escapes and decode automatically with any JSON parser.

## Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/store/v2/?provider=xsolla" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

jwt = os.environ["KARDS_JWT"]
url = "https://kards.live.1939api.com/store/v2/"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

resp = requests.get(url, headers=headers, params={"provider": "xsolla"}, timeout=10)
resp.raise_for_status()
store = resp.json()
print("Currency:", store["currency"], "Groups:", len(store["groups"]))
```

```ts [TypeScript]
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch('https://kards.live.1939api.com/store/v2/?provider=xsolla', {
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

const store = await response.json()
console.log(store.currency, store.groups.length)
```

:::

---

## Get Store Transaction Receipts

<ApiBadge method="GET" /> `/store/v2/txn`

> Retrieves store purchase receipts for the authenticated player (advertised as `endpoints.purchase` in `GET /`).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None

### Response (`200 OK`)

```json
{
  "message": "OK",
  "receipts": [],
  "status": 200
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `message` | `string` | Status text (`"OK"`) |
| `receipts` | `StoreReceipt[]` | List of transaction receipts (`[]` when empty) |
| `status` | `number` | Status code (`200`) |

---

## Purchase Store Offer

<ApiBadge method="POST" /> `/store/v2/txn`

> Purchases an in-game store offer (`offerId`) using Gold, Diamonds, a daily free claim, or **real-money checkout**.

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Content-Type**: `application/json`

### Request Body

```json
{
  "offerId": 16569,
  "groupId": 73,
  "group": 4,
  "transactionType": 1,
  "language": "zh-hans",
  "provider": "xsolla"
}
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `offerId` | `number` | Yes | Offer ID from `GET /store/v2/` |
| `groupId` | `number` | Recommended | Store group ID from `GET /store/v2/` |
| `group` | `number` | Recommended | Store group index from `GET /store/v2/` |
| `transactionType` | `number` | Yes | Transaction type: `1` = Gold, `2` = Real-money checkout, `3` = Diamonds, `4` = Free daily offer |
| `language` | `string` | Recommended | Client locale code (e.g. `"zh-hans"`) |
| `provider` | `string` | Recommended | Payment provider identifier (e.g. `"xsolla"`) |

### Response

#### 1. In-Game Currency / Free Claim (`200 OK`)

For `transactionType` `1` (Gold), `3` (Diamonds), or `4` (free daily offer), the items are granted immediately:

```json
{
  "message": "OK",
  "newGold": 100,
  "purchasedCount": 1,
  "receiptId": 300000001,
  "receipts": [
    {
      "offerName": "offer_1_core_pack",
      "receiptId": 300000001,
      "items": [
        {
          "data": {
            "cardCount": 5,
            "cardSet": "Core",
            "guaranteedGoldCards": 0,
            "itemType": "pack",
            "packIds": [200000001],
            "rarityMin": {}
          },
          "qty": 1
        }
      ]
    }
  ],
  "status": 200
}
```

#### 2. Real-Money Checkout (`201 Created`)

For `transactionType` `2`, the server creates an external payment order and returns checkout credentials (see [StoreCheckoutResponse](/en/reference/models#store-receipts-purchases-storereceiptsresponse-storepurchaseresponse)):

```json
{
  "message": "OK",
  "receiptId": 300000002,
  "status": 201,
  "token": "<REDACTED_XSOLLA_ACCESS_TOKEN>",
  "url": "https://secure.xsolla.com/paystation3",
  "useNative": false
}
```

| Field | Type | Description |
| :--- | :--- | :--- |
| `receiptId` | `number` | Created order/receipt ID |
| `status` | `number` | Status code (`201`) |
| `url` | `string` | External checkout base URL (e.g. `https://secure.xsolla.com/paystation3`) |
| `token` | `string` | Checkout session `access_token` |
| `useNative` | `boolean` | Whether to use a native payment UI; when `false`, the client opens `<url>?access_token=<token>` in a browser/webview |

::: tip Unified `RewardItem` Schema
`receipts[].items` uses the unified KARDS [`RewardItem`](/en/reference/models#unified-reward-item-rewarditem) structure (`{ data: { itemType, ... }, qty }`), identical to `GET /store/v2/`, `login-reward`, `crate/claim`, and national level rewards.
:::

Common `400` error messages include: `offerId is required`, `Offer not found`, `Insufficient gold`, `Insufficient diamonds`, and `This offer can only be purchased once`.

---

## Redeem Promo Code

<ApiBadge method="GET" /> `/redeem/{code}`

> Claims rewards from a promotional redeem code (Gold, Diamonds, packs, cards, cardbacks, emotes, alt-art, etc.).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)

### Path & Query Parameters

| Name | Location | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `code` | Path | `string` | Yes | Promo code string |
| `new` | Query | *(flag)* | Recommended | Valueless query flag `?new` sent by the official client (e.g. `/redeem/KARDS-XXXX-XXXX-XXX?new`) |

### Response (`200 OK`)

- **Claimed**: Returns `"redeemCodeClaimed"` with a `RewardItem[]` array:

```json
{
  "items": [
    {
      "data": {
        "cardCount": 5,
        "cardSet": "Core",
        "faction": null,
        "guaranteedGoldCards": 0,
        "itemType": "pack",
        "packId": null,
        "packIds": [200000001],
        "rarityMin": {}
      },
      "qty": 1
    },
    {
      "data": {
        "itemType": "gold"
      },
      "qty": 100
    }
  ],
  "status": "redeemCodeClaimed"
}
```

- **Invalid or expired**: `{ "status": "redeemCodeInvalid" }`
- **Already claimed**: `{ "status": "redeemCodeAlreadyClaimed" }`

---

## Get DLC Transactions

<ApiBadge method="GET" /> `/store/txn/dlc`

> Checks platform-linked DLC entitlements/transactions (e.g., Steam/Epic DLCs).

- **Base URL**: `https://kards.live.1939api.com`
- **Auth**: Required (`Authorization: JWT <jwt>`)
- **Request Body**: None

### Response (`200 OK`)

Returns a top-level **JSON array** directly (`[]` when no DLC transactions exist):

```json
[]
```
