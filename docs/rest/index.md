# HTTP 接口总览

所有 HTTP 接口均基于统一的 Base URL，并通过标准的 HTTP 方法与 JSON 格式交互。

- **Base URL**：`https://kards.live.1939api.com`
- **认证与公共头**：请先阅读 [认证与鉴权](/guide/authentication) 与 [公共请求头与响应结构](/guide/conventions)

## 方法徽章说明

文档中各接口标题下方将展示如下方法徽章：

- <ApiBadge method="GET" /> 查询 / 读取资源
- <ApiBadge method="POST" /> 创建 / 提交动作
- <ApiBadge method="PUT" /> 全量更新资源
- <ApiBadge method="PATCH" /> 局部更新资源
- <ApiBadge method="DELETE" /> 删除资源 / 结束会话

## 接口模块目录

各业务模块已拆分为独立文档页面：

| 模块 | 涵盖范围 | 状态 |
| :--- | :--- | :--- |
| **[系统与配置 (System & Config)](/rest/system)** | 客户端启动配置（`/config`）、根路由服务发现（`/`）、首页配置（`/fp/`） | `已收录` |
| **[认证与会话 (Auth & Session)](/rest/auth)** | 设备/账号登录（`POST /session`）、账号绑定（`PUT /session`）、JWT 签发、玩家初始档案 | `已收录` |
| **[玩家与档案 (Player & Profile)](/rest/player)** | 物品、权益、好友、通知、状态/遥测、心跳、统计、战役、任务、成就、资源与军需箱 | `已收录` |
| **[卡牌与卡组 (Cards & Decks)](/rest/cards)** | 收藏（`/library`）、闪卡升级、卡包（`/packs`）、预设卡组与卡组管理 | `已收录` |
| **[对局与匹配 (Matches & Matchmaking)](/rest/matches)** | 重连检查、匹配大厅、开局同步、起手调度、动作同步、结算与每日首胜；观战/回放（参考） | `已收录（含参考）` |
| **[竞技场 (Draft)](/rest/draft)** | 全局配置与奖励表（`/draft/`）、进度状态（`/draft/{player_id}`）；报名/选牌（参考） | `已收录（含参考）` |
| **[商店与活动 (Store & Events)](/rest/store)** | 商品列表（`/store/v2/`）、购买与凭据（`/store/v2/txn`）、兑换码（`/redeem/{code}`）、DLC（`/store/txn/dlc`） | `已收录` |

## 编写新接口文档

新增 HTTP 接口页面时，建议直接使用仓库根目录下的模板 [templates/rest-endpoint.md](https://github.com/kardswalker/kards-api/blob/main/templates/rest-endpoint.md)，以确保参数表、响应包裹、错误码与多语言示例格式一致。
