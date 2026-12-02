# 玩家与档案

## 获取玩家物品与已装备外观

<ApiBadge method="GET" /> `/items/{player_id}`

> 获取指定玩家的物品清单（包括表情、桌面装饰品、卡背等外观道具）及当前已装备的外观列表。该接口地址亦通过根路由 `GET /` 响应中的 `endpoints.my_items` 下发。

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

## 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID（与当前登录会话的 `player_id` 一致） |

## 查询参数与请求体

无。

## 响应结构 (`200 OK`)

直接返回顶层 JSON 对象：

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

### 顶层字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `date` | `string` | 服务端当前 UTC 时间（格式 `YYYY-MM-DD HH:MM:SS`） |
| `equipped_items` | `unknown[]` | 当前已装备的外观槽位列表；未进行任何装备配置时为空数组 `[]` |
| `items` | `PlayerItem[]` | 玩家拥有的物品列表 |

### `items` 元素字段 (`PlayerItem`)

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `item_id` | `string` | 物品唯一标识（如表情 `emote_*`、桌面物品 `item_*`、卡背 `cardback_*`） |
| `cnt` | `number` | 物品数量 / 计数（基础/默认解锁物品实测为 `0`） |
| `details` | `string` | **序列化后的 JSON 字符串**，附加物品详情（默认为空对象字符串 `"{}"`） |

### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

## 注意事项

- **二次序列化字段**：`items[].details` 为 JSON 字符串（实测为 `"{}"`），如需读取内部字段应先 `JSON.parse()`。
- **默认物品列表**：新建账号默认包含一系列基础表情（`emote_*`）、桌面物品（如 `item_lugerinn`）及五国初始卡背（`cardback_starter_*`）。
- **时间格式**：本接口 `date` 字段采用空格分隔的 `YYYY-MM-DD HH:MM:SS` UTC 格式。

## 调用示例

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

## 装备玩家道具与表情

<ApiBadge method="POST" /> `/items/{player_id}`

> 为指定主战国槽位装备表情或桌面道具，或更换玩家头像。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 请求体

```json
{
  "item_id": "emote_greetings",
  "slot": "emote_1",
  "faction": "Germany"
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_id` | `string \| number` | 是 | 物品标识 ID（如 `"emote_greetings"`、`"item_lugerinn"`、`"avatar_feldgrau"`） |
| `slot` | `string` | 是 | 槽位名称：表情为 `emote_1`–`emote_8`，桌面道具为 `item_1`，头像为 `avatar` |
| `faction` | `string` | 是 | 所属主战国（`Germany`、`Britain`、`Soviet`、`USA`、`Japan`）；装备头像时固定为 `"NotAvailable"` |

### 响应结构 (`200 OK`)

成功返回纯文本 `OK`。

---

## 获取玩家权益列表

<ApiBadge method="GET" /> `/entitlements/{player_id}`

> 获取指定玩家已解锁的装饰性权益列表（按类型归类为表情 `emote`、卡背 `cardback` 与桌面道具 `prop`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`（见 [认证与鉴权](/guide/authentication)）
- **限流说明**：待补充

### 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Authorization` | `string` | 是 | `JWT <jwt>` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `X-Api-Key` | `string` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端标识，见 [公共请求头与响应结构](/guide/conventions) |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID（与当前登录会话的 `player_id` 一致） |

### 查询参数与请求体

无。

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（无外层对象包裹）：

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

#### 数组元素字段 (`PlayerEntitlement`)

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `entitlementType` | `string` | 权益类别，已实测值包括 `"emote"`（表情）、`"cardback"`（卡背）、`"prop"`（桌面道具） |
| `name` | `string` | 权益名称标识，与 `GET /items/{player_id}` 中的 `item_id` 对应 |

#### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

### 注意事项

- **双斜杠路径现象**：实测官方客户端发出的请求行路径为 `GET //entitlements/{player_id}`（前缀带双斜杠），但该接口本质对应 `/entitlements/{player_id}`，在 Nginx 网关下两者通常等效。
- **直接返回数组**：与 `/items/{player_id}` 返回对象不同，本接口直接返回顶层 JSON 数组。

### 调用示例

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

## 获取玩家好友与近期对手列表

<ApiBadge method="GET" /> `/players/{player_id}/friends`

> 获取指定玩家的好友列表（含好友关系状态）与近期对局对手列表。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`（见 [认证与鉴权](/guide/authentication)）
- **限流说明**：待补充

### 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Authorization` | `string` | 是 | `JWT <jwt>` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `X-Api-Key` | `string` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端标识，见 [公共请求头与响应结构](/guide/conventions) |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID（与当前登录会话的 `player_id` 一致） |

### 查询参数

| 参数名 | 类型 | 必填 | 示例值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `action` | `string` | 是 | `player-friends` | 固定操作标识 |
| `get_mapped_values` | `boolean` | 推荐 | `true` | 是否返回映射后的玩家信息字段 |

### 请求体

无。

### 响应结构 (`200 OK`)

直接返回顶层 JSON 对象（以下为新账号无好友与对局记录时的实测响应）：

```json
{
  "friends": [],
  "previous_opponents": []
}
```

#### 顶层字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `friends` | `unknown[]` | 好友与好友申请列表（非空元素详细字段待实测样本补充） |
| `previous_opponents` | `unknown[]` | 近期对局对手列表（非空元素详细字段待实测样本补充） |

#### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

### 注意事项

- **双斜杠路径现象**：实测官方客户端发出的请求行路径为 `GET //players/{player_id}/friends?...`（前缀带双斜杠），在文档中以规范路径 `/players/{player_id}/friends` 展示。

### 调用示例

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

## 添加好友与同意好友申请

<ApiBadge method="POST" /> `/players/{player_id}/friends`

> 发送好友申请或同意收到的好友申请（两者复用同一 `POST` 接口，通过参数区分）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 请求体

- **方式 A：通过呼号与标签发送好友申请**

```json
{
  "friend_id": -1,
  "friend_name": "Commander",
  "friend_tag": 1234
}
```

- **方式 B：同意收到的好友申请**

```json
{
  "friend_id": 10000002,
  "friend_name": "",
  "friend_tag": -1
}
```

### 响应结构 (`201 Created`)

```json
{
  "friend_id": 10000002
}
```

成功后服务端会通过 WebSocket 向相关客户端推送 `refresh_friends` 通知以刷新好友列表。

---

## 删除好友 / 取消申请

<ApiBadge method="DELETE" /> `/players/{player_id}/friends`

> 移除已有好友或取消/拒绝待处理的好友申请。

### 请求体

```json
{
  "friend_id": 10000002
}
```

### 响应结构 (`200 OK`)

成功返回 `200 OK`（空响应体或 `{}`）。

---

## 获取玩家通知列表

<ApiBadge method="GET" /> `/players/notifications/{player_id}`

> 拉取指定玩家当前的待处理通知列表（例如好友对战邀请等社交通知）。客户端在登录后初始化阶段会请求该接口。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`（见 [认证与鉴权](/guide/authentication)）
- **限流说明**：待补充

### 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Authorization` | `string` | 是 | `JWT <jwt>` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `X-Api-Key` | `string` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端标识，见 [公共请求头与响应结构](/guide/conventions) |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `player_id` | `number` | 是 | 玩家档案数字 ID（与当前登录会话的 `player_id` 一致） |

### 查询参数与请求体

无。

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（无待处理通知时返回空数组 `[]`；非空通知元素的具体字段待实测样本补充）：

```json
[]
```

#### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

### 注意事项

- **直接返回数组**：与 `/entitlements/{player_id}` 类似，本接口直接返回顶层 JSON 数组。

### 调用示例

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

## 发送好友通知与友谊赛挑战

<ApiBadge method="POST" /> `/players/notifications/{player_id}`

> 向指定好友发送友谊赛挑战邀请，或响应收到的挑战（接受、拒绝、取消）。路径参数 `player_id` 为目标好友的玩家 ID。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 请求体 (`FriendNotificationRequest`)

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

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | `number` | 推荐 | 通知序号或挑战 ID |
| `from_player_id` | `number` | 是 | 发起挑战的玩家 ID |
| `notification` | `string` | 是 | 通知类型：`"challenge"`（友谊赛邀请）或 `"rematch"`（再来一局邀请） |
| `int_1` / `int_2` | `number` | 否 | 扩展整型参数（默认 `0`） |
| `str_1` | `string` | 是 | 挑战动作：`"request"`（发起挑战）、`"accept"`（接受）、`"decline"`（拒绝）、`"cancel"`（取消） |
| `str_2` | `string` | 否 | 扩展字符串参数（默认 `""`） |

### 响应结构 (`201 Created`)

成功返回 `201 Created`（空响应体），服务端随即通过 WebSocket `notification` 通道将序列化后的通知内容转发给目标玩家。

---

## 更新玩家状态与事件上报

<ApiBadge method="PUT" /> `/players/{player_id}`

> 执行玩家账号状态更新、领取登录奖励、新手引导进度标记/跳过、清除新卡标记、设置玩家呼号与客户端埋点上报。目前已通过抓包确认 `accept-eula`、`login-reward`、`skip-tutorial`、`set-tutorials-seen`、`remove-new-cards`、`set-name` 与 `log-player-event` 七个动作。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **限流说明**：待补充

### 请求体

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `action` | `string` | 是 | 操作类型；已实测 `"accept-eula"`、`"login-reward"`、`"skip-tutorial"`、`"set-tutorials-seen"`、`"remove-new-cards"`、`"set-name"`、`"log-player-event"` |
| `value` | `string` | 是 | 对应参数值（见下表） |

#### 已实测 `action` 列表

| `action` | `value` 格式与示例 | 说明 |
| :--- | :--- | :--- |
| `accept-eula` | `"accepted"` | 同意最终用户许可协议（EULA） |
| `login-reward` | `"<day>;<param>"`（如 `"1;55425"`） | 领取第 `day` 天的登录奖励（请求附带 `?new` 查询标记） |
| `skip-tutorial` | `"<faction>"`（如 `"Germany"`） | 跳过指定主战国的新手教程（适用于 `Germany`、`Britain`、`Soviet`、`USA`、`Japan`） |
| `set-tutorials-seen` | `"unlocking_germany_1"` | 标记已完成或已观看指定新手引导关卡 |
| `remove-new-cards` | `"<card_type_id>"`（如 `"card_unit_panzer_38_t"`） | 查看新获得卡牌后，从 `new_cards` 列表中移除指定卡牌的新卡高亮标记 |
| `set-name` | `"<callsign>"`（如 `"Commander"`） | 首次设置或修改玩家呼号，服务端返回新呼号与自动分配的 4 位数字 `#tag` |
| `log-player-event` | `"<topic>;<json_payload>"` | 上报玩家行为或性能遥测事件（分号前为主题，分号后为 JSON 字符串） |

#### `log-player-event` 实测示例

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

### 响应结构 (`200 OK`)

- **`accept-eula` / `skip-tutorial` / `set-tutorials-seen` / `remove-new-cards` / `log-player-event`**：成功时直接返回空 JSON 对象 `{}`：

```json
{}
```

- **`set-name`**：返回设置后的呼号与系统分配的 4 位数字标签（`player_tag`）：

```json
{
  "player_name": "Commander",
  "player_tag": 1234
}
```

- **`login-reward`**：返回当前领取天数、下次重置时间与奖励列表（见 [LoginRewardResponse](/reference/models#领取登录奖励响应-loginrewardresponse)）：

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

## 玩家在线心跳上报与下线注销

<ApiBadge method="PUT" /> `/players/{player_id}/heartbeat`  
<ApiBadge method="DELETE" /> `/players/{player_id}/heartbeat`

> 维持玩家在线状态的心跳接口。客户端在进入大厅/对局期间定期发送 `PUT` 保持在线；正常退出客户端时发送 `DELETE` 注销在线心跳。该接口地址亦通过 `POST /session` 响应中的 `heartbeat_url` 下发。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无（`Content-Length: 0`）

### 响应结构 (`200 OK`)

`PUT` 与 `DELETE` 实测均直接返回空 JSON 对象 `{}`：

```json
{}
```

---

## 获取玩家生涯统计数据

<ApiBadge method="GET" /> `/playerstats/{player_id}`

> 获取指定玩家的累计胜负、天梯最高段位、军官俱乐部最高排名及连胜等统计指标。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（`PlayerStat[]`）：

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

| `stat_name` | 类型 | 说明 |
| :--- | :--- | :--- |
| `total_wins` | `number` | 累计胜场数 |
| `total_lost` | `number` | 累计败场数 |
| `top_oc_pos` | `number` | 军官俱乐部（OC）历史最高排名；未进入时实测为 `-100` |
| `highest_rank` | `number` | 历史最高天梯段位；无数据时实测为 `-1` |
| `top_streak` | `number` | 历史最高连胜场次 |
| `current_winning_streak_battle` | `number` | 当前排位连胜场次 |

---

## 获取玩家战役进度

<ApiBadge method="GET" /> `/campaign/{player_id}`

> 获取指定玩家的单人 PVE 战役进度列表（对应 `GET /` 登录后返回的 `endpoints.campaign`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（未解锁/未开始任何战役时返回空数组 `[]`；非空元素字段待实测补充）：

```json
[]
```

---

## 获取每日任务列表

<ApiBadge method="GET" /> `/players/{player_id}/dailymissions`

> 获取指定玩家当前的每日任务（含新手任务）列表与完成进度（对应 `POST /session` 中的 `dailymissions_url`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 响应结构 (`200 OK`)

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `id` | `number` | 任务实例记录 ID |
| `mission_id` | `string` | 任务模板标识（如 `recruit_play_battle_any`、`recruit_buy_pack`、`recruit_open_pack`） |
| `player_id` | `number` | 玩家档案 ID |
| `slot` | `number` | 任务槽位编号（`1`、`2`、`3`） |
| `counter` | `number` | 当前任务进度计数 |
| `canceled` | `boolean` | 是否已取消/更换 |
| `completed_date` | `string \| null` | 完成时间（ISO 8601 UTC） |
| `create_date` / `modify_date` | `string` | 创建与更新时间（ISO 8601 UTC） |
| `details` | `unknown \| null` | 附加任务详情 |

---

## 完成每日任务（领取任务奖励）

<ApiBadge method="PUT" /> `/players/{player_id}/dailymissions`

> 提交每日任务完成或进度更新操作（如 `action: "finish"` 完成任务并领取奖励）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **Content-Type**：`application/json`

### 请求体

```json
{
  "id": 100000001,
  "action": "finish",
  "counter": 0
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | `number` | 是 | 任务实例记录 ID（对应 `GET /players/{player_id}/dailymissions` 返回的 `id`） |
| `action` | `string` | 是 | 任务操作类型；已实测 `"finish"`（完成并领取奖励） |
| `counter` | `number` | 是 | 任务进度计数 |

### 响应结构 (`200 OK`)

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `rewards` | `StoreOfferItem[]` | 完成任务发放的奖励物品列表（如 `gold` 等） |

---

## 获取玩家成就列表

<ApiBadge method="GET" /> `/players/{player_id}/achievements`

> 获取指定玩家的成就解锁记录列表（对应 `POST /session` 中的 `achievements_url`）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`

### 响应结构 (`200 OK`)

直接返回顶层 **JSON 数组**（`PlayerAchievement[]`，新账号尚无成就记录时返回空数组 `[]`）：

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `id` | `number` | 成就进度记录 ID |
| `name` | `string` | 成就标识名称（如 `"starters"`） |
| `player_id` | `number` | 玩家档案 ID |
| `counter` | `number` | 当前成就进度计数 |
| `last_claim_level` | `number` | 上次已领取的成就等级 |
| `details` | `Record<string, unknown>` | 附加详情对象 |
| `create_date` / `modify_date` | `string` | 创建与更新时间（ISO 8601 UTC） |

---

## 更新成就进度（已实测）

<ApiBadge method="PUT" /> `/players/{player_id}/achievements`

> 批量设置或更新玩家的成就进度计数器。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **Content-Type**：`application/json`

### 请求体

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

### 响应结构 (`200 OK`)

成功返回空 JSON 对象 `{}`。

---

## 获取玩家资源余额

<ApiBadge method="GET" /> `/players/{player_id}/resources`

> 获取指定玩家当前的货币与资源余额（金币、钻石、粉尘、竞技场入场券及可领取的军需箱等级）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无

### 响应结构 (`200 OK`)

```json
{
  "claimable_crate_level": 0,
  "diamonds": 10,
  "draft_admissions": 0,
  "dust": 0,
  "gold": 0
}
```

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `claimable_crate_level` | `number` | 当前可领取的军需箱等级 |
| `diamonds` | `number` | 钻石余额 |
| `draft_admissions` | `number` | 竞技场入场券数量 |
| `dust` | `number` | 万能牌碎片 / 粉尘余额 |
| `gold` | `number` | 金币余额 |

---

## 领取军需箱奖励

<ApiBadge method="PUT" /> `/crate/claim`

> 领取当前账号已累积的可领取军需箱奖励（当 `claimable_crate_level > 0` 或满足领取条件时调用），并返回本次开箱获得的奖励物品列表与粉尘增量。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无（`Content-Length: 0`）

### 响应结构 (`200 OK`)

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `dust` | `number` | 本次领取获得的粉尘 / 碎片数量 |
| `items` | `StoreOfferItem[]` | 获得的奖励物品列表（每项包含 `data` 与数量 `qty`，`data.itemType` 可为 `card`、`gold` 等） |

---

## 领取主战国等级奖励

<ApiBadge method="PUT" /> `/nationalrewards/{faction}/{level}`

> 领取指定主战国达到对应等级后的进度奖励（如卡牌、闪卡、卡包、货币或头像等外观物品）。各主战国均通用此路径格式。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **请求体**：无（`Content-Length: 0`）

### 路径与查询参数

| 参数名 | 位置 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `faction` | Path | `string` | 是 | 主战国名称（如 `Germany`、`Britain`、`Soviet`、`USA`、`Japan`） |
| `level` | Path | `number` | 是 | 要领取奖励的目标国家等级（如 `8`） |
| `new` | Query | *(flag)* | 推荐 | 实测客户端附带空值查询参数 `?new` |

### 响应结构 (`200 OK`)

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

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `reason` | `string` | 奖励发放原因标识（固定为 `"national_level_reward"`） |
| `cards` | `unknown[]` | 获得的普通卡牌列表 |
| `gold_cards` | `unknown[]` | 获得的闪卡列表 |
| `items` | `string[]` | 获得的装饰性物品 ID 列表（如 `"avatar_feldgrau"`） |
| `packs` | `unknown[]` | 获得的卡包列表 |
| `gold` | `number` | 获得的金币数量 |
| `diamonds` | `number` | 获得的钻石数量 |
| `dust` | `number` | 获得的粉尘数量 |
| `drafts` | `number` | 获得的竞技场入场券数量 |
| `resources` | `number` | 其他资源增量 |

---

## 获取玩家基础信息与公开档案

<ApiBadge method="GET" /> `/players/{player_id}`  
<ApiBadge method="GET" /> `/players/{player_id}/profile`

> 查询指定玩家的基础呼号信息或公开个人档案（含头像、勋章与绶带）。

### `GET /players/{player_id}` 响应 (`200 OK`)

```json
{
  "player_id": 10000001,
  "player_name": "Commander",
  "player_tag": 1234
}
```

### `GET /players/{player_id}/profile` 响应 (`200 OK`)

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

## 客户端日志上报

<ApiBadge method="POST" /> `/players/{player_id}/logger`

> 上报客户端运行诊断或异常日志。请求需携带 `Authorization: JWT <jwt>`，成功后返回 `200 OK`。
