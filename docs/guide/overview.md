# 概述与免责声明

欢迎阅读 **KARDS API 社区文档**。本文档旨在为社区工具、战绩查询、卡组分析等第三方开发者提供清晰、结构化的接口参考。

## 基础约定

| 项目 | 约定值 | 说明 |
| :--- | :--- | :--- |
| **REST Base URL** | `https://kards.live.1939api.com` | 所有 RESTful HTTP 接口均以此作为基准地址 |
| **WebSocket 地址** | `wss://ws.live.1939api.com/ws` | 由 [`POST /session`](/rest/auth) 的 `server_options.websocketurl` 下发，详见 [WebSocket 协议与总览](/websocket/) |
| **版本号策略** | 无固定版本号 | 不预设 `/v1` 等全局固定版本前缀 |
| **通信协议** | RESTful HTTP + WebSocket | 请求与实时推送混合使用 |
| **数据格式** | JSON (`UTF-8`) | 详见 [公共请求头与响应结构](/guide/conventions) |

## 文档结构导航

- **[认证与鉴权](/guide/authentication)**：登录凭证获取、Token 传递方式与刷新机制。
- **[公共请求头与响应结构](/guide/conventions)**：通用 Header、HTTP 方法语义、统一响应包裹与字段格式。
- **[错误码说明](/guide/errors)**：HTTP 状态码、业务错误码及 WebSocket 关闭码。
- **[注意事项](/guide/notes)**：限流重试、缓存策略、凭证脱敏及合规建议。
- **[RESTful HTTP API](/rest/)**：按业务模块组织的 REST 接口文档。
- **[WebSocket API](/websocket/)**：实时长连接握手、心跳及双向事件消息。
- **[数据模型](/reference/models)** & **[调用示例](/reference/examples)**：核心 Schema 与多语言示例代码。

## 免责声明

::: danger 请务必阅读
1. **非官方性质**：本文档为社区整理与维护的开源参考资料，**非 1939 Games 官方发布**，亦未获得 1939 Games 的官方背书、支持或授权。
2. **知识产权**：KARDS 游戏名称、logo、卡牌数据及服务端接口归 **1939 Games** 所有。
3. **准确性与稳定性**：由于服务端接口可能随游戏版本更新而调整或下线，本文档不保证内容的实时准确性与向后兼容性；标记为“待补充 / 示例”的部分仅作结构占位。
4. **合规使用**：开发者应自觉遵守 KARDS 官方用户协议与当地法律法规，严禁将本文档用于恶意攻击、爬取敏感隐私数据、破坏游戏平衡或违反服务条款的行为。使用相关接口产生的一切风险与责任由调用方自行承担。
:::
