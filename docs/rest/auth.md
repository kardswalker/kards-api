# 认证与会话

## 登录 / 创建会话

<ApiBadge method="POST" /> `/session`

> 客户端在请求根路由 `GET /` 后紧接着发起的登录与会话初始化接口。支持使用本地设备标识符（`device_id`）自动登录；若该设备标识符未绑定任何账号（且 `automatic_account_creation` 为 `true`），则会自动新建一个 KARDS 账号。成功后签发有效期 24 小时的 RS256 JWT，并返回玩家档案、子资源 URL、经济进度及服务端下发配置（含 WebSocket 连接地址）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：无需携带认证头（该接口本身用于换取 `jwt` 会话令牌）
- **限流说明**：待补充

## 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Content-Type` | `string` | 是 | `application/json` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `X-Api-Key` | `string` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端标识，见 [公共请求头与响应结构](/guide/conventions) |

## 请求体 (`SessionLoginRequest`)

以下示例展示了 `provider: "device_id"` 方式的登录请求体（所有敏感标识符已脱敏）：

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

### 顶层请求参数

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `provider` | `string` | 是 | 登录渠道标识，例如 `"device_id"`（其他渠道如 Steam / 邮箱待补充） |
| `provider_details` | `object` | 否 | 渠道附加参数，如 `{"payment_provider": "XSOLLA"}` |
| `client_type` | `string` | 是 | 客户端引擎类型，例如 `"UE5"` |
| `build` | `string` | 是 | 客户端构建版本与渠道，例如 `"Kards 1.61.27589.launcher"` |
| `version` | `string` | 是 | 客户端版本号（实测与 `build` 一致） |
| `app_guid` | `string` | 是 | 应用标识，固定为 `"Kards"` |
| `platform_type` | `string` | 是 | 操作系统类型，例如 `"Windows"` |
| `platform_version` | `string` | 是 | 操作系统详细版本字符串 |
| `platform_info` | `string` | 是 | **序列化后的 JSON 字符串**，包含硬件与环境信息（见下表） |
| `account_linking` | `string` | 否 | 账号绑定参数；普通设备登录时为空字符串 `""` |
| `language` | `string` | 推荐 | 客户端界面语言代码，例如 `"zh-Hans"` |
| `automatic_account_creation` | `boolean` | 否 | 当设备标识符未绑定任何账号时，是否自动新建一个 KARDS 账号（`true`） |
| `username` | `string` | 是 | `device_id` 模式下格式为 `device:<device_id>` |
| `password` | `string` | 是 | 设备凭证密码（`device_password`） |

::: info Windows `device_id` 登录机制说明
在 Windows 客户端上，使用 `provider: "device_id"` 自动登录时：
- `device_id` 与 `device_password` 读取自注册表路径 `HKEY_CURRENT_USER\SOFTWARE\Kards`。
- 它们属于**本地设备标识符与设备凭证**，并非玩家 KARDS 账号密码的加密形式。
- 若该设备标识符未绑定任何账号（且 `automatic_account_creation` 为 `true`），服务端会自动新建一个 KARDS 账号（未设置呼号前 `player_name` 默认为 `"<anon>"`）；玩家也可以将已有 KARDS 账号绑定到该设备标识符，或使用其他登录方式。
:::

### `platform_info` 解析字段

`platform_info` 需先进行一次 `JSON.parse()`，内部包含如下字段：

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `device_profile` | `string` | 设备配置文件，例如 `"Windows"` |
| `cpu_vendor` | `string` | CPU 厂商标识，例如 `"GenuineIntel"` |
| `cpu_brand` | `string` | CPU 型号字符串 |
| `gpu_brand` | `string` | GPU 型号字符串 |
| `num_cores_physical` | `number` | 物理核心数 |
| `num_cores_logical` | `number` | 逻辑线程数 |
| `physical_memory_gb` | `number` | 物理内存容量（GB） |
| `hash` | `string` | 设备硬件环境指纹哈希 |
| `locale` | `string` | 系统区域语言，例如 `"en-US"` |

## 响应结构 (`200 OK`)

直接返回顶层 JSON 对象（无外层包裹）。以下为脱敏与精简后的示例（`server_options` 实际为包含完整开关与活动配置的长 JSON 字符串）：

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

### 1. 会话与账号信息

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `jwt` | `string` | RS256 签名的 JWT 会话令牌（有效期 **24 小时**） |
| `jti` | `string` | 本次会话的 JWT ID，与 `jwt` Payload 中的 `jti` 一致 |
| `user_id` | `number` | 用户账号数字 ID |
| `player_id` | `number` | 玩家档案数字 ID（用于拼接 `/players/<player_id>/...` 子资源） |
| `client_id` | `number` | 客户端会话/设备数字 ID |
| `player_name` | `string` | 玩家昵称；未设置呼号的新建匿名账号为 `"<anon>"` |
| `player_tag` | `number` | 玩家标签编号（如 `#1234`，未设置时为 `0`） |
| `email` | `string \| null` | 绑定的邮箱地址 |
| `email_verified` | `boolean` | 邮箱是否已验证 |
| `email_reward_received` | `boolean` | 是否已领取邮箱绑定奖励 |
| `linker_account` | `string \| null`（可选） | 绑定的 KARDS 邮箱账号（仅在账号已绑定时返回） |
| `locale` | `string` | 账号语言标识（小写，如 `"zh-hans"`） |
| `currency` | `string` | 商店结算货币代码，例如 `"USD"` |
| `is_online` | `boolean` | 在线状态标记 |
| `online_flag` | `boolean` | 在线标记 |
| `show_eula` | `boolean` | 是否需要展示 EULA 协议弹窗 |
| `server_time` | `string` | 服务端当前时间，格式为 `YYYY.MM.DD-HH.MM.SS` |
| `last_logon_date` | `string` | 上次登录时间（ISO 8601 UTC） |
| `last_crate_claimed_date` | `string` | 上次领取军需箱时间（ISO 8601 UTC） |
| `last_daily_mission_cancel` | `string \| null` | 上次取消每日任务时间 |
| `last_daily_mission_renewal` | `string \| null` | 上次刷新每日任务时间 |
| `misc` | `object` | 扩展信息对象，如 `createDate`（账号创建时间）与 `mktOptOut`（营销退订标记，如 `1`） |

### 2. JWT Payload 结构 (`RS256`)

解码 `jwt` 第二段（Payload）后包含以下声明字段（`exp - iat = 86400` 秒，即 **24 小时**）：

| 声明字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `user_name` | `string` | 登录用户名；未绑定邮箱时为 `device:Windows-<device_id>`，绑定 KARDS 邮箱账号后变为 `linker:<email>`（`provider` 仍为 `"device"`，`external_id` 仍为 `Windows-<device_id>`） |
| `user_id` | `number` | 用户账号 ID |
| `identity_id` | `number` | 身份认证记录 ID |
| `provider` | `string` | 认证来源（如 `"device"`） |
| `external_id` | `string` | 外部渠道 ID（如 `Windows-<device_id>`） |
| `payment` | `string` | 支付渠道状态（如 `"notavailable"`） |
| `roles` | `string[]` | 权限角色列表 |
| `iat` | `number` | 签发时间（Unix 秒级时间戳） |
| `exp` | `number` | 过期时间（Unix 秒级时间戳，`iat + 86400`） |
| `jti` | `string` | JWT 唯一标识 |
| `iss` | `string` | 签发方，固定为 `"kards-backend"` |
| `tier` | `string` | 服务环境层级，例如 `"LIVE"` |
| `language` | `string` | 语言代码（如 `"zh-Hans"`） |
| `client_id` | `number` | 客户端 ID |
| `player_id` | `number` | 玩家档案 ID |

### 3. 玩家子资源 URL

服务端在登录后直接返回当前玩家的子资源入口地址：

| 字段 | 说明 |
| :--- | :--- |
| `achievements_url` | 玩家成就接口（`/players/<player_id>/achievements`） |
| `dailymissions_url` | 每日任务接口（`/players/<player_id>/dailymissions`） |
| `decks_url` | 玩家卡组接口（`/players/<player_id>/decks`） |
| `heartbeat_url` | 玩家心跳上报接口（`/players/<player_id>/heartbeat`） |
| `library_url` | 玩家卡牌收藏接口（`/players/<player_id>/library`） |
| `packs_url` | 玩家卡包接口（`/players/<player_id>/packs`） |

### 4. 经济、赛季与国家进度

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `gold` | `number` | 金币数量 |
| `diamonds` | `number` | 钻石数量 |
| `dust` | `number` | 万能牌碎片 / 粉尘数量 |
| `draft_admissions` | `number` | 竞技场入场券数量 |
| `stars` | `number` | 天梯星星数量 |
| `is_officer` / `has_been_officer` | `boolean` | 军官俱乐部会员当前状态 / 历史状态 |
| `claimable_crate_level` | `number` | 当前可领取的军需箱等级 |
| `double_xp_end_date` | `string` | 双倍经验结束时间（未激活时为 `"0001-01-01T00:00:00Z"`） |
| `season_id` | `number` | 当前天梯赛季编号 |
| `season_end` | `string` | 当前赛季结束时间（ISO 8601 UTC） |
| `season_wins` | `number` | 当前赛季胜场数 |
| `<nation>_level` | `number` | 主战国等级（`britain`、`germany`、`japan`、`soviet`、`usa`） |
| `<nation>_level_claimed` | `number` | 已领取等级奖励的主战国等级 |
| `<nation>_xp` | `number` | 主战国当前经验值 |
| `tutorials_done` | `number` | 已完成新手教程数量 |
| `tutorials_finished` | `string[]` | 已完成的新手教程列表（例如 `["unlocking_germany_1", "germany_cards_rewarded", "tutorial_skip"]`） |

### 5. 奖励与客户端状态字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `8_day_rewards` | `Record<string, object>` | 新手 8 日登录奖励配置表（键 `"1"`–`"8"`） |
| `new_player_login_reward` | `object` | 新手登录奖励进度（`day`、`reset`、`seconds`） |
| `login_rewards_type` | `number` | 登录奖励类型枚举 |
| `rewards` | `unknown[]` | 待领取奖励列表 |
| `new_cards` | `string[]` | 新获得待展示卡牌类型 ID 列表（例如 `["card_unit_1st_infantry_regiment"]`） |
| `cards_blacklist` | `Array<{ card_type: string; end_date: string }>` | 临时禁用卡牌列表及解除时间 |
| `launch_messages` | `unknown[]` | 启动弹窗公告列表 |
| `decks` | `{ headers: DeckSummary[] }`（可选） | 玩家已有卡组摘要列表（与 `GET /players/<player_id>/decks` 中的 `DeckSummary` 结构一致） |
| `all_knockout_tourneys` | `KnockoutTourney[]`（可选） | 所有淘汰赛活动列表（含 `id`、`name`、`start_date`、`end_date`、`rules_json_str`） |
| `current_knockout_tourney` | `KnockoutTourney \| null`（可选） | 当前进行中的淘汰赛活动 |
| `current_mini_sit_n_go` | `MiniSitNGo \| null`（可选） | 当前遭遇战（Skirmish）活动（含 `id`、`name`、`end_date`、`hasWon`、`rules_json_str`） |

### 6. `server_options` 关键配置说明

`server_options` 为**序列化后的 JSON 字符串**，使用前需先 `JSON.parse()`。其中包含大量客户端功能开关、商店折扣、活动横幅（`front_page_data`）与轮换信息，核心字段如下：

| 内部字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `websocketurl` | `string` | **WebSocket 服务端地址**：`wss://ws.live.1939api.com/ws` |
| `versions` | `string[]` | 当前支持的客户端版本列表 |
| `battle_wait_time` | `number` | 对局匹配等待超时参数（秒） |
| `idel_disconnect_minutes` | `number` | 空闲断线分钟数（注意原字段拼写为 `idel`） |
| `draft_card_limits` | `{ blacklist: string[]; whitelist: string[] }` | 竞技场禁用与白名单卡牌配置 |
| `reserve_changes` | `Array<{ due_date: string; coming_back: string[]; to_be_reserved: string[] }>` | 预备役卡牌轮换预告与列表 |
| `locked_cards` | `Array<{ cards: string[]; unlock_date: string }>` | 尚未解锁的卡牌及解锁时间 |
| `front_page_data` | `Record<string, object[]>` | 按语言区域分类的客户端首页轮播与模块配置 |

## 错误响应

当关闭 `automatic_account_creation`（设为 `false`）且使用未绑定任何账号的 `device_id` 尝试登录时，服务端返回 `404 Not Found`：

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

| HTTP 状态码 | `error.code` | `error.description` | 说明 |
| :--- | :--- | :--- | :--- |
| `404` | `user_error` | `USER_NOT_FOUND` | 设备标识符未绑定任何 KARDS 账号，且未开启自动建号（`automatic_account_creation: false`） |

通用错误响应格式与其余状态码请参阅 [错误码说明](/guide/errors)。

## 注意事项

- **二次序列化字段**：请求中的 `platform_info` 与响应中的 `server_options` 均为**JSON 字符串**，发送前需序列化、接收后需二次解析。
- **时间格式差异**：`POST /session` 顶层的 `server_time` 采用点分格式（`YYYY.MM.DD-HH.MM.SS`），而 `GET /` 中的 `server_time` 以及本响应内的 `last_logon_date`、`season_end` 等字段采用 `ISO 8601 UTC` 格式。
- **脱敏要求**：`jwt`、`jti`、`username`（含 `device_id`）、`password`（`device_password`）、`user_id`、`player_id` 与 `platform_info.hash` 均属于账号或设备敏感信息，在公开示例或日志中应始终脱敏。

## 调用示例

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

## 账号绑定与切换登录

<ApiBadge method="PUT" /> `/session`

> 为当前已登录的设备会话（例如通过 `device_id` 登录的匿名/临时账号）注册并绑定新的 KARDS 邮箱账号，或将其绑定/切换到**已有**的 KARDS 邮箱账号。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：需要 `Authorization: JWT <jwt>`
- **Content-Type**：`application/json`

### 请求体 (`SessionLinkAccountRequest`)

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `action` | `string` | 是 | 操作类型：`create_new_link`（创建并绑定新邮箱账号）或 `link_two_accounts`（绑定并切换到已有邮箱账号） |
| `linker_username` | `string` | 是 | 要绑定或登录的 KARDS 账号邮箱 |
| `linker_password` | `string` | 是 | 该 KARDS 账号的登录密码 |

::: code-group

```json [创建并绑定新账号 (create_new_link)]
{
  "action": "create_new_link",
  "linker_username": "player@example.com",
  "linker_password": "<REDACTED_PASSWORD>"
}
```

```json [绑定/登录已有账号 (link_two_accounts)]
{
  "action": "link_two_accounts",
  "linker_username": "player@example.com",
  "linker_password": "<REDACTED_PASSWORD>"
}
```

:::

### 响应结构 (`200 OK`)

::: warning 返回格式注意
该接口成功后**不返回 JSON**，而是返回纯文本（`Content-Type: text/html; charset=utf-8`）：
:::

- `action: "create_new_link"` 成功时返回：

```text
CREATE:OK
```

- `action: "link_two_accounts"` 成功时返回：

```text
LINK:OK
```

### 后续会话刷新流程

当 `PUT /session` 返回 `LINK:OK` 后，客户端会立即使用同一 `device_id` 重新调用 `POST /session` 以拉取绑定后账号的完整档案与新 JWT：
- 新 JWT Payload 中的 `user_name` 会由 `device:Windows-<device_id>` 变为 `linker:<email>`（`provider` 仍为 `"device"`，`external_id` 仍为 `Windows-<device_id>`）。
- 响应体顶层会出现 `linker_account`（绑定的邮箱地址），且对于已有进度与卡组的账号，还会返回 `decks`（`{ headers: DeckSummary[] }`）、`all_knockout_tourneys`、`current_knockout_tourney` 与 `current_mini_sit_n_go` 等字段。
