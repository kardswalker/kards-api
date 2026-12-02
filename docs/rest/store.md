# 商店与活动

## 获取商店商品与优惠列表

<ApiBadge method="GET" /> `/store/v2/`

> 获取游戏内商店的分组商品、货币定价（金币 / 钻石 / 法币）、限购次数与限时活动配置。该接口地址亦通过根路由 `GET /` 响应中的 `endpoints.view_offers` 下发。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`（见 [认证与鉴权](/guide/authentication)）
- **限流说明**：待补充

## 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Authorization` | `string` | 是 | `JWT <jwt>` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `X-Api-Key` | `string` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端标识，见 [公共请求头与响应结构](/guide/conventions) |

## 查询参数

| 参数名 | 类型 | 必填 | 示例值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `provider` | `string` | 推荐 | `xsolla` | 支付渠道标识，对应 `POST /session` 中的 `provider_details.payment_provider` |

## 响应结构 (`200 OK`)

直接返回顶层 JSON 对象（以下示例对 `alwaysFeatured` 与 `groups` 做了精简展示，完整类型见 [StoreOffersResponse](/reference/models#商店商品列表-storeoffersresponse)）：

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

### 顶层字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `alwaysFeatured` | `StoreGroup` | 常驻精选商品分组 |
| `currency` | `string` | 法币定价货币代码（如 `"USD"`） |
| `groups` | `StoreGroup[]` | 商店商品分组列表 |
| `message` | `string` | 服务端状态消息（如 `"Offers for 2026-12-02T07:44:34"`） |
| `status` | `number` | 状态码（正常为 `200`） |
| `ts` | `number` | 服务端生成时间戳（Unix 秒级时间戳） |

### 分组字段 (`StoreGroup`)

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `group` | `number` | 商店分类编号（已实测：`1` 精选/预购礼包、`2` 装饰/预组卡组、`3` 每日单卡、`4` 卡包、`5` 钻石、`6` 当月战场通票、`7` 多月通票、`11` 战区战役、`12` 门票/医疗包等） |
| `groupId` | `number` | 分组 ID（常驻基础分组可为 `-1`） |
| `startDate` / `endDate` | `string` | 分组生效时间范围（`YYYY-MM-DDTHH:MM:SS`） |
| `hidden` | `boolean \| null` | 是否隐藏分组（例如在商店隐藏入口但仍可直购的战区战役或门票） |
| `offers` | `StoreOffer[]` | 该分组下的商品列表 |

### 商品字段 (`StoreOffer`)

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `offerId` | `number` | 商品数字 ID（用于 `kards:shop:open:<offerId>` 与下单交易） |
| `offerName` | `string` | 商品唯一标识符 |
| `title` / `description` | `string \| null` | 商品本地化标题与描述（每日单卡等部分商品可为 `null`） |
| `diamonds` | `number \| null` | 钻石售价 |
| `gold` | `number \| null` | 金币售价 |
| `real` | `number \| null` | 法币售价（单位由外层 `currency` 决定） |
| `discount` | `number \| null` | 折扣信息 |
| `bonus` | `boolean \| null` | 是否为额外奖励/免费赠送槽位 |
| `bonusItems` | `StoreOfferItem[] \| null` | 额外赠送物品列表（如首充/大额钻石附赠） |
| `items` | `StoreOfferItem[]` | 商品包含的内容项（`data.itemType` 可为 `pack`、`diamonds`、`card`、`deck`、`prop`、`avatar`、`emote`、`cardback`、`campaign`、`bp`、`token`、`draft`、`medkit` 等） |
| `limit` / `purchased` | `number \| null` | 限购上限与已购买次数 |
| `priority` | `number \| null` | 排序优先级 |
| `slotType` | `string \| null` | 展示标签（如 `most_popular`、`just_released`、`exclusive_deal`、`top_seller`、`best_value`、`boost_deck`、`special`） |
| `timed` | `boolean \| null` | 是否为限时商品 |
| `fulfilAfter` | `string \| null` | 预购商品延迟到账时间 |
| `mainImage` / `thumbnail` / `smallThumb` | `string` | 商品宣传图与缩略图 URL |

### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

## 注意事项

- **双斜杠路径现象**：实测官方客户端请求行路径为 `GET //store/v2/?provider=xsolla`（前缀带双斜杠），在文档中以规范路径 `/store/v2/` 记录。
- **文本编码**：返回的中文标题与描述在原始响应体中以 JSON Unicode 转义（`\uXXXX`）传输，标准 JSON 解析器会自动解码为 UTF-8 字符串。

## 调用示例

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

## 查询商店交易凭据

<ApiBadge method="GET" /> `/store/v2/txn`

> 查询当前玩家的商店购买交易凭据与订单记录（对应 `GET /` 中的 `endpoints.purchase`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无

### 响应结构 (`200 OK`)

```json
{
  "message": "OK",
  "receipts": [],
  "status": 200
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `message` | `string` | 状态消息（正常为 `"OK"`） |
| `receipts` | `StoreReceipt[]` | 交易凭据列表（无交易记录时为空数组 `[]`） |
| `status` | `number` | 状态码（正常为 `200`） |

---

## 购买商店商品

<ApiBadge method="POST" /> `/store/v2/txn`

> 使用金币、钻石、每日免费领取或**法币直购**购买商店中的指定商品（`offerId`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **Content-Type**：`application/json`

### 请求体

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

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `offerId` | `number` | 是 | 商品编号（来自 `GET /store/v2/` 中的 `offerId`） |
| `groupId` | `number` | 推荐 | 所属商品分组 ID（来自 `GET /store/v2/` 中的 `groupId`） |
| `group` | `number` | 推荐 | 所属商品分组序号（来自 `GET /store/v2/` 中的 `group`） |
| `transactionType` | `number` | 是 | 支付/交易类型：`1` = 金币购买，`2` = 法币直购（创建外部支付订单），`3` = 钻石购买，`4` = 每日免费商品领取 |
| `language` | `string` | 推荐 | 客户端语言代码（如 `"zh-hans"`） |
| `provider` | `string` | 推荐 | 支付渠道标识（如 `"xsolla"`） |

### 响应结构

#### 1. 游戏内货币 / 免费领取 (`200 OK`)

当 `transactionType` 为 `1`（金币）、`3`（钻石）或 `4`（每日免费领取）时，直接完成发放并返回商品回执：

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

#### 2. 法币直购下单 (`201 Created`)

当 `transactionType` 为 `2`（法币直购）时，服务端创建外部支付订单并返回收银台跳转凭据（见 [StoreCheckoutResponse](/reference/models#商店交易凭据与购买-storereceiptsresponse-storepurchaseresponse)）：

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `receiptId` | `number` | 本次支付订单编号 |
| `status` | `number` | 状态码（`201`） |
| `url` | `string` | 外部收银台基础地址（如 `https://secure.xsolla.com/paystation3`） |
| `token` | `string` | 本次支付会话的 `access_token` |
| `useNative` | `boolean` | 是否使用原生客户端支付组件；为 `false` 时客户端在浏览器/内嵌 WebView 中打开 `<url>?access_token=<token>` 完成支付 |

::: tip 统一的 `RewardItem` 物品结构
响应中 `receipts[].items` 采用 KARDS 全站统一的 [`RewardItem`](/reference/models#统一奖励物品-rewarditem) 结构（`{ data: { itemType, ... }, qty }`），与 `GET /store/v2/`、每日登录奖励（`login-reward`）、军需箱（`crate/claim`）及国家等级奖励完全一致。
:::

常见 `400` 错误消息包括：`offerId is required`、`Offer not found`、`Insufficient gold`、`Insufficient diamonds`、`This offer can only be purchased once`。

---

## 兑换码兑换

<ApiBadge method="GET" /> `/redeem/{code}`

> 使用官方兑换码领取奖励（金币、钻石、卡包、卡牌、卡背、表情或异画等）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 路径与查询参数

| 参数名 | 位置 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `code` | Path | `string` | 是 | 兑换码字符串 |
| `new` | Query | *(flag)* | 推荐 | 实测客户端附带空值查询参数 `?new`（如 `/redeem/KARDS-XXXX-XXXX-XXX?new`） |

### 响应结构 (`200 OK`)

- **兑换成功**：返回状态与统一的 `RewardItem[]` 物品列表：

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

- **无效或已过期**：`{ "status": "redeemCodeInvalid" }`
- **已领取过 / 已被他人使用**：`{ "status": "redeemCodeAlreadyClaimed" }`

---

## 查询 DLC 交易记录

<ApiBadge method="GET" /> `/store/txn/dlc`

> 查询玩家在外部平台（如 Steam / Epic）关联的 DLC 购买记录。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（无 DLC 记录时为 `[]`）：

```json
[]
```
