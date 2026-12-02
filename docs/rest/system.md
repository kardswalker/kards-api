# 系统与配置

## 获取客户端启动配置

<ApiBadge method="GET" /> `/config`

> 客户端启动阶段（登录前）拉取的全局启动配置，用于获取服务维护状态提示与外部功能链接模板（如找回密码页面）。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：无需认证（客户端在未登录状态下最先发起的业务请求之一）
- **限流说明**：待补充（建议客户端每次启动拉取一次即可）

## 请求头

可参考 [公共请求头与响应结构](/guide/conventions)；以下为官方客户端实测请求头：

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Accept` | `string` | 推荐 | `*/*` 或 `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端格式：`kards/++UE5+Release-5.6-Fork-CL-0 (http-eventloop) Windows/10.0.19045.1.256.64bit` |

::: info 关于 `User-Agent` 生成规则
官方客户端的 `User-Agent` 由 **Unreal Engine 5（虚幻引擎 5）** 的 HTTP 模块自动生成，结构如下：
- `kards`：游戏项目标识
- `++UE5+Release-5.6-Fork-CL-0`：引擎分支与构建版本标识（随游戏客户端大版本更新可能变化）
- `(http-eventloop)`：UE5 HTTP 事件循环后端标识
- `Windows/10.0.19045.1.256.64bit`：根据玩家当前的操作系统、系统内部版本号与位数动态生成

第三方调用时通常可替换为常规自定义 `User-Agent`（服务端是否校验该字段仍待进一步验证）。
:::

## 查询参数与请求体

无。该接口为无参数 `GET` 请求（实测客户端附带 `Content-Length: 0`）。

## 响应结构

### 成功响应 (`200 OK`)

实测该接口直接返回顶层 JSON 对象（`Content-Type: application/json; charset=utf-8`），无外层包裹字段。完整类型定义见 [ClientConfig](/reference/models#clientconfig)。

```json
{
  "xserver_closed": "The servers will be up again at 22:00 UTC.\n\n服务器维护\n世界标准时间22:00(UTC)上线",
  "xserver_closed_header": "Server maintenance",
  "forgot_password_url": "https://www.kards.com/auth/recovery?lang={lang}"
}
```

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `forgot_password_url` | `string` | 是 | 找回密码页面 URL 模板，包含 `{lang}` 语言占位符（例如 `zh-Hans`、`en` 等） |
| `xserver_closed` | `string` | 否 | 停服维护公告正文（支持换行与多语言文本）；见下方注意事项 |
| `xserver_closed_header` | `string` | 否 | 停服维护公告标题；见下方注意事项 |

### 错误响应

通用 HTTP 状态码请参阅 [错误码说明](/guide/errors)。

## 注意事项

- **维护字段前缀 `x` 的含义（推测）**：在服务器正常在线时，维护公告字段以 `x` 开头（`xserver_closed`、`xserver_closed_header`），推测服务端通过加 `x` 前缀临时禁用配置项，而在实际停服维护时可能切换为 `server_closed` / `server_closed_header`（或仅在维护期间由客户端读取）；该行为尚未在维护窗口实测验证，建议解析时同时兼容或保持宽松处理。
- **URL 模板占位符**：`forgot_password_url` 中的 `{lang}` 需由客户端在跳转前替换为当前界面语言代码。
- **负载均衡响应头**：实测服务端位于 AWS ELB 之后（响应头含 `Server: awselb/2.0`）。

## 调用示例

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/config" \
  -H "Accept: application/json"
```

```python [Python]
import requests

url = "https://kards.live.1939api.com/config"
headers = {
    "Accept": "application/json",
    "User-Agent": "kards-community-client/1.0",
}

response = requests.get(url, headers=headers, timeout=10)
response.raise_for_status()
config = response.json()
print("Forgot password URL:", config.get("forgot_password_url"))
```

```ts [TypeScript]
interface ClientConfig {
  forgot_password_url: string
  xserver_closed?: string
  xserver_closed_header?: string
  [key: string]: unknown
}

const response = await fetch('https://kards.live.1939api.com/config', {
  method: 'GET',
  headers: {
    Accept: 'application/json'
  }
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const config = (await response.json()) as ClientConfig
console.log(config)
```

:::

---

## 获取根路由与服务发现

<ApiBadge method="GET" /> `/`

> 根路由服务发现接口（HATEOAS 风格），客户端在拉取 `/config` 后紧接着发起该请求，用于获取各业务模块入口 URL、服务端当前时间及后端部署/构建信息。

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求**：可选（未登录时可正常访问，但用户相关字段 `current_user` 及 `endpoints.my_*` 将返回 `null`）
- **限流说明**：待补充

### 请求头

| Header | 类型 | 必填 | 示例值 / 说明 |
| :--- | :--- | :--- | :--- |
| `Host` | `string` | 是 | `kards.live.1939api.com` |
| `Accept` | `string` | 推荐 | `application/json` |
| `Accept-Encoding` | `string` | 推荐 | `deflate, gzip` |
| `Authorization` | `string` | 可选 | 登录后携带 `JWT <jwt>`，将返回 `current_user`、`my_*` 与 `campaign*` 字段 |
| `X-Api-Key` | `string` | 推荐 | 客户端与版本标识，格式为 `1939-kards-<app_key>:Kards <version>.<channel>`（例如 `1939-kards-<app_key>:Kards 1.61.27589.launcher`） |
| `User-Agent` | `string` | 推荐 | 官方 UE5 客户端格式，见 [公共请求头与响应结构](/guide/conventions) |

::: info 关于 `X-Api-Key` 结构说明
- 冒号左侧 `1939-kards-<app_key>` 为客户端应用标识密钥（用于区分接入应用，而非玩家个人账号密钥；文档中已将十六进制后缀脱敏为 `<app_key>`）。
- 冒号右侧 `Kards <version>.<channel>` 为客户端版本号与分发渠道标识（如 `Kards 1.61.27589.launcher`）。
:::

### 查询参数与请求体

无。该接口为无参数 `GET` 请求（实测客户端附带 `Content-Length: 0`）。

### 响应结构

#### 成功响应 (`200 OK`)

直接返回顶层 JSON 对象（`Content-Type: application/json`，`Server: nginx/1.23.2`）。完整类型定义见 [RootDiscoveryResponse](/reference/models#rootdiscoveryresponse)。

```json
{
  "build_info": {
    "build_timestamp": "2026-11-27T14:39:50Z",
    "commit_hash": "687d0f72",
    "version": ""
  },
  "current_user": null,
  "endpoints": {
    "draft": "https://kards.live.1939api.com/draft/",
    "email": "https://kards.live.1939api.com/email/set",
    "lobbyplayers": "https://kards.live.1939api.com/lobbyplayers",
    "matches": "https://kards.live.1939api.com/matches",
    "matches2": "https://kards.live.1939api.com/matches/v2/",
    "my_draft": null,
    "my_items": null,
    "my_player": null,
    "players": "https://kards.live.1939api.com/players",
    "purchase": "https://kards.live.1939api.com/store/v2/txn",
    "root": "https://kards.live.1939api.com",
    "session": "https://kards.live.1939api.com/session",
    "store": "https://kards.live.1939api.com/store/",
    "tourneys": "https://kards.live.1939api.com/tourney/",
    "transactions": "https://kards.live.1939api.com/store/txn",
    "view_offers": "https://kards.live.1939api.com/store/v2/"
  },
  "host_info": {
    "container_name": "kards-backend-LIVE",
    "docker_image": "618005890699.dkr.ecr.eu-west-1.amazonaws.com/kards-backend:live",
    "host_address": "10.75.2.59",
    "host_name": "f56d58c72feb",
    "instance_id": "i-032fb529e62ebadc5"
  },
  "server_time": "2026-12-02T07:44:25.011847Z",
  "service_name": "kards-backend",
  "tenant_name": "1939-kardslive",
  "tier_name": "LIVE"
}
```

#### 顶层字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `build_info` | `BuildInfo` | 后端构建信息（构建时间、提交哈希、版本号） |
| `current_user` | `JwtPayload \| null` | 当前登录用户的 JWT 解码信息；未鉴权时为 `null` |
| `endpoints` | `EndpointsMap` | 服务端下发的各业务模块入口 URL 映射表 |
| `host_info` | `HostInfo` | 处理本次请求的后端容器与实例信息 |
| `server_time` | `string` | 服务端当前 UTC 时间（ISO 8601 微秒精度） |
| `service_name` | `string` | 服务名称（如 `kards-backend`） |
| `tenant_name` | `string` | 租户标识（如 `1939-kardslive`） |
| `tier_name` | `string` | 环境层级（如 `LIVE`） |

#### `build_info` 字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `build_timestamp` | `string` | 后端构建时间（ISO 8601 UTC） |
| `commit_hash` | `string` | 构建对应的 Git 短提交哈希 |
| `version` | `string` | 版本号字符串（实测可能为空字符串 `""`） |

#### `endpoints` 字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `root` | `string` | 根服务地址 |
| `session` | `string` | 登录 / 会话入口（`/session`） |
| `players` | `string` | 玩家列表 / 查询入口（`/players`） |
| `lobbyplayers` | `string` | 大厅玩家入口（`/lobbyplayers`） |
| `matches` | `string` | 对局接口入口（`/matches`） |
| `matches2` | `string` | 新版对局接口入口（`/matches/v2/`） |
| `draft` | `string` | 竞技场入口（`/draft/`） |
| `store` | `string` | 商店入口（`/store/`） |
| `view_offers` | `string` | 商店商品 / 优惠列表入口（`/store/v2/`） |
| `purchase` | `string` | 购买交易入口（`/store/v2/txn`） |
| `transactions` | `string` | 交易记录入口（`/store/txn`） |
| `tourneys` | `string` | 锦标赛入口（`/tourney/`） |
| `email` | `string` | 邮箱绑定 / 设置入口（`/email/set`） |
| `my_draft` | `string \| null` | 当前玩家的竞技场资源地址（`/draft/<player_id>`）；未登录时为 `null` |
| `my_items` | `string \| null` | 当前玩家的物品资源地址（`/items/<player_id>`）；未登录时为 `null` |
| `my_player` | `string \| null` | 当前玩家的个人档案地址（`/players/<player_id>`）；未登录时为 `null` |
| `campaign` | `string` | （仅登录后返回）战役主资源入口（`/campaign/<player_id>`） |
| `campaign.abort_victory` | `string` | （仅登录后返回）中止战役胜利结算（`/campaign/<player_id>/abort_victory`） |
| `campaign.reset` | `string` | （仅登录后返回）重置战役进度（`/campaign/<player_id>/reset`） |
| `campaign.strategy` | `string` | （仅登录后返回）战役策略接口（`/campaign/<player_id>/strategy`） |
| `campaign.upgrade` | `string` | （仅登录后返回）战役升级接口（`/campaign/<player_id>/upgrade`） |
| `campaign.victory` | `string` | （仅登录后返回）战役胜利结算（`/campaign/<player_id>/victory`） |

#### `host_info` 字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `container_name` | `string` | 容器名称 |
| `docker_image` | `string` | 容器镜像地址 |
| `host_address` | `string` | 内网宿主 IP |
| `host_name` | `string` | 容器主机名 |
| `instance_id` | `string` | AWS EC2 实例 ID |

#### 错误响应

通用 HTTP 状态码请参阅 [错误码说明](/guide/errors)。

### 注意事项

- **服务发现与动态路由**：客户端通过该接口动态获取各个子模块的 URL（如 `/session`、`/matches/v2/`、`/store/v2/`），因此建议优先从 `endpoints` 读取路径而非硬编码。
- **登录前后差异**：未携带 `Authorization: JWT <jwt>` 请求时，`current_user`、`my_draft`、`my_items`、`my_player` 均为 `null`，且不会下发 `campaign*` 路由；登录成功后再次请求会填充 `current_user`（即 JWT Payload 解码后的声明对象）、`my_*` 玩家专属 URL 及 6 个 `campaign*` 战役路由。
- **时间同步**：`server_time` 精确到微秒级 UTC 时间，可用于客户端校时或校验签名/活动时间窗口。

### 调用示例

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/" \
  -H "Accept: application/json" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import requests

url = "https://kards.live.1939api.com/"
headers = {
    "Accept": "application/json",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

response = requests.get(url, headers=headers, timeout=10)
response.raise_for_status()
root_info = response.json()
print("Server time:", root_info["server_time"])
print("Session endpoint:", root_info["endpoints"]["session"])
```

```ts [TypeScript]
const response = await fetch('https://kards.live.1939api.com/', {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    'X-Api-Key': '1939-kards-<app_key>:Kards 1.61.27589.launcher'
  }
})

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`)
}

const rootInfo = await response.json()
console.log(rootInfo.server_time, rootInfo.endpoints)
```

:::

---

## 获取客户端首页配置

<ApiBadge method="GET" /> `/fp/`

> 获取游戏客户端主界面的动态内容配置，包括轮播横幅（`type: 0`）、快捷入口瓷砖（`type: 1`）、弹窗推广（`type: 2`）以及面向特定玩家的定向推荐内容（`targeted`）。文本内容会根据当前会话的语言设置（如 `zh-Hans`）返回对应本地化版本。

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

### 查询参数与请求体

无。

### 响应结构 (`200 OK`)

直接返回顶层 JSON 对象（以下示例对 `elements` 列表做了精简展示，完整类型见 [FrontPageResponse](/reference/models#首页配置-frontpageresponse)）：

```json
{
  "changed": true,
  "elements": [
    {
      "content": {
        "banner_text": { "font_size": 56, "text": "" },
        "enabled": false,
        "heading": { "font_size": 64, "text": "12 月战场通票" },
        "icon": { "icon_url": "" },
        "image_url": "https://d3t4xohaeg8xj9.cloudfront.net/kards/store/bp37/ch_bp37_carousel.png",
        "link": "kards:shop:open:6794781",
        "position": 0,
        "priority": 1,
        "row": 0,
        "sub_heading": { "font_size": 40, "text": "收益高达 600%！现已上架商店。" },
        "type": 0
      },
      "elementId": 588,
      "endDate": "2026-12-14T23:59:00Z",
      "isPublished": true,
      "isTargeted": false,
      "startDate": "2026-12-01T00:01:00Z"
    },
    {
      "content": {
        "banner_text": { "font_size": 56, "text": "" },
        "enabled": false,
        "heading": { "font_size": 80, "text": "竞技场" },
        "icon": { "icon_url": "https://helsinki-test.s3.eu-west-1.amazonaws.com/box-2/box_draft_icon.png" },
        "image_url": "https://helsinki-test.s3.eu-west-1.amazonaws.com/box-2/box_draft_edge_unclesam.jpg",
        "link": "kards:draft",
        "position": 0,
        "priority": 3,
        "row": 0,
        "slot": 1,
        "sub_heading": { "font_size": 80, "text": "" },
        "type": 1
      },
      "elementId": 31,
      "endDate": "2027-09-30T12:10:00Z",
      "isPublished": true,
      "isTargeted": false,
      "startDate": "2024-06-17T23:59:00Z"
    }
  ],
  "message": "OK",
  "status_code": 200,
  "targeted": [
    {
      "content": {
        "banner_text": { "font_size": 56, "text": "" },
        "enabled": false,
        "heading": { "font_size": 56, "text": "需要入门帮助？" },
        "icon": { "icon_url": "" },
        "image_url": "https://helsinki-test.s3.eu-west-1.amazonaws.com/main-banner-2/Kards_Academy_B_3d_comp.png",
        "link": "news:https://www.kards.com/zh/kards-academy",
        "position": 0,
        "priority": 4,
        "row": 0,
        "sub_heading": { "font_size": 56, "text": "点击此处获取实用提示和指南" },
        "type": 0
      },
      "elementId": 184,
      "endDate": "2027-01-31T07:44:29.126597Z",
      "isPublished": true,
      "isTargeted": true,
      "startDate": "2026-12-02T07:44:29.126597Z"
    }
  ]
}
```

#### 顶层字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `changed` | `boolean` | 配置是否有变更 |
| `elements` | `FrontPageElement[]` | 通用首页元素列表（轮播图、快捷入口、弹窗推广） |
| `targeted` | `FrontPageElement[]` | 面向当前玩家状态的定向推荐元素列表（如新手学院入口） |
| `message` | `string` | 状态文本，正常为 `"OK"` |
| `status_code` | `number` | HTTP 状态码，正常为 `200` |

#### `FrontPageElement` 字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `elementId` | `number` | 元素唯一 ID |
| `startDate` | `string` | 生效开始时间（ISO 8601 UTC） |
| `endDate` | `string` | 生效结束时间（ISO 8601 UTC） |
| `isPublished` | `boolean` | 是否已发布 |
| `isTargeted` | `boolean` | 是否为定向投放元素 |
| `content` | `FrontPageContent` | 元素展示内容与交互跳转配置 |

#### `content` (`FrontPageContent`) 关键字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `type` | `number` | 元素展示类型：`0` = 轮播横幅，`1` = 快捷入口瓷砖，`2` = 弹窗广告 |
| `heading` | `{ font_size: number; text: string }` | 主标题文本与字号 |
| `sub_heading` | `{ font_size: number; text: string }` | 副标题文本与字号 |
| `banner_text` | `{ font_size: number; text: string }` | 横幅附加文本与字号 |
| `image_url` | `string` | 背景或主图 URL |
| `icon` | `{ icon_url: string }` | 图标 URL 对象 |
| `link` | `string` | 点击跳转目标（支持客户端协议如 `kards:shop:open:<id>`、`kards:draft`、`kards:openpacks`，或 `news:https://...`、`http:...` 外链） |
| `priority` / `row` / `position` | `number` | 排序优先级与排版位置 |
| `slot` | `number` | （可选，常见于 `type: 1`）快捷入口槽位索引 |
| `ad_context` / `ad_frequency` / `ad_limit` | `number` | （可选，常见于 `type: 2`）弹窗广告上下文、展示频率与次数上限 |
| `enabled` | `boolean` | 启用标记 |

#### 错误响应

通用 HTTP 状态码与错误包裹格式请参阅 [错误码说明](/guide/errors)。

### 注意事项

- **客户端内链协议**：`link` 字段常使用 `kards:` 自定义协议（如 `kards:shop:open:6794781`、`kards:shop:category:featured`、`kards:draft`、`kards:openpacks`）或 `news:` 前缀新闻链接，第三方展示时需按前缀分别处理。
- **动态内容本地化**：返回的中文文本（Unicode 转义 `\uXXXX`）与活动日期均与当前登录账号的 `language` 关联。

### 调用示例

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/fp/" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>" \
  -H "X-Api-Key: 1939-kards-<app_key>:Kards 1.61.27589.launcher"
```

```python [Python]
import os
import requests

jwt = os.environ["KARDS_JWT"]
url = "https://kards.live.1939api.com/fp/"
headers = {
    "Accept": "application/json",
    "Authorization": f"JWT {jwt}",
    "X-Api-Key": "1939-kards-<app_key>:Kards 1.61.27589.launcher",
    "User-Agent": "kards-community-client/1.0",
}

resp = requests.get(url, headers=headers, timeout=10)
resp.raise_for_status()
fp = resp.json()
print("Elements:", len(fp["elements"]), "Targeted:", len(fp["targeted"]))
```

```ts [TypeScript]
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const response = await fetch('https://kards.live.1939api.com/fp/', {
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

const fp = await response.json()
console.log(fp.elements, fp.targeted)
```

:::
