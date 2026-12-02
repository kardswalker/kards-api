# 卡牌与卡组

本模块包含玩家卡牌收藏、未开启卡包（均已通过抓包验证）以及卡组增删改查接口（参考逆向服务端整理）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：所有接口均需携带 `Authorization: JWT <jwt>`

---

## 获取玩家卡牌收藏

<ApiBadge method="GET" /> `/players/{player_id}/library`

> 获取指定玩家已拥有的卡牌收藏及新获得卡牌列表（对应 `POST /session` 中的 `library_url`）。

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID |

### 响应结构 (`200 OK`)

以下为脱敏后的实测响应示例（新账号尚未获得卡牌时，`cards` 与 `new_cards` 均为空数组 `[]`）：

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `cards` | `PlayerLibraryCard[]` | 玩家收藏中已拥有的卡牌条目列表（新账号未获卡时为空数组 `[]`） |
| `new_cards` | `string[]` | 新获得待查看高亮的完整卡牌类型 ID 列表（在客户端查看对应卡牌后，通过 [`PUT /players/{player_id}`](/rest/player#更新玩家状态与事件上报) 的 `action: "remove-new-cards"` 清除） |

#### 卡牌条目字段 (`PlayerLibraryCard`)

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `card_type` | `string` | 2 位紧凑卡牌短编码（如 `"2R"`、`"44"`、`"fX"`，与卡组导入码中的卡牌编码一致；注意与 `new_cards` 中的完整卡牌 ID 如 `"card_unit_panzer_38_t"` 格式不同） |
| `count` | `number` | 拥有的普通卡牌数量 |
| `gold_card_count` | `number` | 拥有的闪卡数量 |
| `player_id` | `number` | 所属玩家档案数字 ID |
| `recently_crafted_count` | `number` | 近期合成的数量（通常用于可全额分解/撤销提示） |

---

## 合成 / 升级闪卡

<ApiBadge method="PUT" /> `/players/{player_id}/library`

> 将指定的普通卡牌升级/合成为闪卡。

### 请求体

```json
{
  "action": "convert_to_gold_card",
  "value": "card_unit_panzer_38_t"
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `action` | `string` | 是 | 固定为 `"convert_to_gold_card"` |
| `value` | `string` | 是 | 目标卡牌的完整类型 ID（如 `"card_unit_panzer_38_t"`） |

### 响应结构 (`200 OK`)

成功时返回 `{}`（部分服务端实现会返回含 `card_type`、`converted`、`gold_card_count`、`gold`、`cost`、`request_id` 的回执对象）。

---

## 获取未开启卡包列表

<ApiBadge method="GET" /> `/players/{player_id}/packs`

> 获取指定玩家当前待开启的卡包列表（对应 `POST /session` 中的 `packs_url`）。

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（`PlayerPack[]`，无未开卡包时为空数组 `[]`）：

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `id` | `number` | 卡包实例数字 ID（开包时传入 `PUT /players/{player_id}/packs`） |
| `player_id` | `number` | 所属玩家档案 ID |
| `card_set` | `string` | 卡包规格与所属扩展包，格式为 `"<张数>\|<扩展包>"`（如 `"5\|Core"`） |
| `create_date` / `modify_date` | `string` | 创建与更新时间（ISO 8601 UTC） |
| `date_opened` | `string \| null` | 开启时间（未开启时为 `null`） |
| `details` | `unknown \| null` | 附加详情 |

---

## 开启卡包

<ApiBadge method="PUT" /> `/players/{player_id}/packs`

> 开启指定 ID 的未开封卡包，返回本次开出的卡牌列表与重复卡牌转化粉尘总量。

### 请求体

```json
{
  "id": 0
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | `number` | 是 | 卡包类型或实例 ID（来自 `GET /players/{player_id}/packs`） |

### 响应结构 (`200 OK`)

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `cards` | `PackOpenedCard[]` | 开出的卡牌列表（含 `card_name`、`dust`、`is_gold_card`、`new_card`、`recycled`） |
| `total_dust` | `number` | 重复卡牌自动分解获得的总粉尘 |

---

## 卡组管理

### 获取玩家卡组列表

<ApiBadge method="GET" /> `/players/{player_id}/decks`  
<ApiBadge method="GET" /> `/players/{player_id}/decks/{deck_id}`

> 获取当前玩家的卡组摘要列表（`DeckSummary[]`）；调用 `/decks/0` 时同样返回全部卡组列表。

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `id` | `number` | 卡组数字 ID |
| `player_id` | `number` | 所属玩家 ID |
| `name` | `string` | 卡组名称 |
| `main_faction` | `string` | 主国标识（如 `Germany`、`Britain`、`Soviet`、`USA`、`Japan`） |
| `ally_faction` | `string` | 盟国标识 |
| `card_back` | `string` | 卡背外观标识 |
| `deck_code` | `string` | 卡组分享/导入编码字符串 |
| `favorite` | `boolean` | 是否设为收藏 |
| `last_played` / `create_date` / `modify_date` | `string` | ISO 8601 时间戳 |

### 创建卡组

<ApiBadge method="POST" /> `/players/{player_id}/decks`

- **请求体**：`{ "name": "New Deck", "main_faction": "Germany", "ally_faction": "Japan", "deck_code": "%%13|..." }`
- **响应 (`200 OK`)**：返回新建的 `DeckSummary` 对象。

### 更新卡组卡牌内容

<ApiBadge method="PUT" /> `/players/{player_id}/decks/{deck_id}`

- **请求体**：`{ "action": "fill", "deck_code": "%%13|..." }`
- **响应 (`200 OK`)**：更新指定卡组的 `deck_code` 卡牌构成。

### 卡组快捷属性操作

<ApiBadge method="PUT" /> `/players/{player_id}/decks`

- **请求体**：`{ "id": 10001, "action": "rename" | "change_card_back" | "make_favorite", "name": "..." }`
  - `action: "rename"`：`name` 为新卡组名称
  - `action: "change_card_back"`：`name` 为新卡背 ID（如 `"cardback_starter_german"`）
  - `action: "make_favorite"`：切换或设置收藏状态（无需 `name`）
- **响应 (`201 Created`)**：实测返回 `null`。

### 删除卡组与预设卡组

- <ApiBadge method="DELETE" /> `/players/{player_id}/decks/{deck_id}` — 删除指定卡组（`200 OK`）
- <ApiBadge method="GET" /> `/items/decks/{deck_name}` — 按预设卡组标识（如 `deck_usa_its_raining_men`）查询系统预设卡组，实测 `200 OK` 直接返回纯文本卡组导入码（例如 `%%5a|DBbCbpcxfGj4j8vOy2y7yxyzzx;d4ggohrcv7vUy5y9yBys;bKxY;~;;;|ce1j`）
