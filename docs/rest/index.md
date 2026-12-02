# REST HTTP API 总览

所有 REST HTTP 接口均基于统一的 Base URL，并通过标准的 HTTP 方法与 JSON 格式交互。

- **Base URL**：`https://kards.live.1939api.com`
- **认证与公共头**：请先阅读 [认证与鉴权](/guide/authentication) 与 [公共请求头与响应结构](/guide/conventions)

## 方法徽章说明

文档中各接口标题下方将展示如下方法徽章：

- <ApiBadge method="GET" /> 查询 / 读取资源
- <ApiBadge method="POST" /> 创建 / 提交动作
- <ApiBadge method="PUT" /> 全量更新资源
- <ApiBadge method="PATCH" /> 局部更新资源
- <ApiBadge method="DELETE" /> 删除资源 / 结束会话

## 模块规划（待补充）

随着具体接口资料逐步整理，将按以下业务模块拆分独立文档页面：

| 模块 | 涵盖范围（规划） | 状态 |
| :--- | :--- | :--- |
| **认证与会话 (Auth / Session)** | 登录、Token 交换与刷新、会话状态 | `待补充` |
| **玩家与档案 (Player / Profile)** | 玩家基本信息、等级、战绩统计 | `待补充` |
| **卡牌与卡组 (Cards & Decks)** | 卡牌元数据、收藏、卡组列表与卡组代码 | `待补充` |
| **对局与排行榜 (Matches & Leaderboard)** | 天梯排行、对局记录、赛季信息 | `待补充` |
| **商店与活动 (Store & Events)** | 商店商品、任务、活动状态（如适用） | `待补充` |

## 编写新接口文档

新增 REST 接口页面时，建议直接使用仓库根目录下的模板 [templates/rest-endpoint.md](https://github.com/kardswalker/kards-api/blob/main/templates/rest-endpoint.md)，以确保参数表、响应包裹、错误码与多语言示例格式一致。
