# 认证与鉴权

本文档说明访问 KARDS RESTful HTTP 与 WebSocket 接口时的认证与鉴权整体流程。

## 认证流程概览

官方客户端启动后按以下顺序完成引导与登录（详见 [系统与配置](/rest/system) 与 [认证与会话](/rest/auth)）：

```text
+--------+     1. GET /config & GET / (获取配置与路由)      +-------------------------------+
| Client | ----------------------------------------------> | https://kards.live.1939api.com |
+--------+                                                 +-------------------------------+
    |
    |  2. POST /session (携带 device_id / 账号凭证换取 jwt)
    | --------------------------------------------------------->
    |
    | <------- 3. 返回 RS256 JWT (有效期 24h) & websocketurl ---
    |
    |  4. 携带凭证访问后续 REST API 或连接 wss://ws.live.1939api.com/ws
    +---------------------------------------------------------->
```

## 凭证获取方式

目前已确认 [`POST /session`](/rest/auth) 登录入口支持以下方式：

- **设备标识符自动登录（`provider: "device_id"`）**：
  - 在 Windows 上从注册表 `HKEY_CURRENT_USER\SOFTWARE\Kards` 读取 `device_id` 与 `device_password`。
  - 以 `username: "device:<device_id>"` 与 `password: "<device_password>"` 提交请求；若该设备标识符未绑定任何账号且 `automatic_account_creation` 为 `true`，服务端会自动新建一个 KARDS 账号。
  - 玩家也可以将正式 KARDS 账号绑定到该设备标识符，或通过其他 `provider`（如邮箱/Steam，样本待补充）登录。
- **返回凭证**：
  - `jwt`：采用 **RS256** 签名的标准 JWT，签发方 `iss` 为 `"kards-backend"`，有效期为 **24 小时**（`exp - iat = 86400` 秒）。
  - `jti`：会话唯一标识，与 `jwt` Payload 中的 `jti` 一致。
  - `server_options.websocketurl`：返回实时通信地址 `wss://ws.live.1939api.com/ws`。

## 携带凭证方式

### RESTful HTTP 请求

已实测确认，登录后的 RESTful HTTP 请求通过 `Authorization` 请求头携带 `jwt`，**前缀为 `JWT`（而非 `Bearer`）**：

```http
Authorization: JWT <YOUR_JWT>
```

> 请勿在 URL 查询参数中明文传递长期有效的凭据，以免被代理或日志系统记录。

### WebSocket 连接

WebSocket 地址为 `wss://ws.live.1939api.com/ws`（由 `POST /session` 响应中的 `server_options.websocketurl` 下发）。实测握手阶段需注意两点：

1. **请求头直接传裸 JWT**：使用 `Authorization: <jwt>`（**不带** `JWT ` 或 `Bearer ` 前缀，与 RESTful HTTP 的 `Authorization: JWT <jwt>` 不同）。
2. **携带子协议**：`Sec-WebSocket-Protocol: wss`。

## 令牌生命周期与刷新

- **有效期**：`jwt` 有效期为 **24 小时**（`86400` 秒）。
- **刷新机制**：待补充（当返回 `401 Unauthorized` 或临近过期时，可重新调用 `POST /session` 或专用的刷新/心跳接口，待实测确认）。

## 安全与脱敏建议

- **切勿提交真实凭证**：文档示例、Issue 或代码仓库中请一律使用 `<REDACTED_JWT>`、`<REDACTED_DEVICE_ID>` 等占位符替换真实令牌、设备 ID、硬件指纹哈希与玩家 ID。
- **最小权限与环境变量**：在本地脚本或服务中通过环境变量读取凭证，避免硬编码在源码内。
- **日志脱敏**：打印 HTTP 请求与 WebSocket 帧日志时，过滤 `Authorization`、`jwt`、`jti`、`username` 及 `password` 字段。
