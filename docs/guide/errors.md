# 错误码说明

本页汇总调用 KARDS RESTful HTTP 与 WebSocket 接口时可能遇到的状态码、业务错误码及连接关闭码。

## HTTP 状态码

| 状态码 | 含义 | 常见原因与建议处理 |
| :--- | :--- | :--- |
| `200 OK` | 请求成功 | 正常解析响应体 |
| `201 Created` | 创建成功 | 资源已创建，按响应体读取新资源信息 |
| `204 No Content` | 请求成功（无响应体） | 常见于删除或状态确认操作 |
| `400 Bad Request` | 请求参数错误 | 检查路径、查询参数或 JSON 字段类型与必填项 |
| `401 Unauthorized` | 未认证或凭证失效 | 检查 Token 是否缺失、格式错误或已过期 |
| `403 Forbidden` | 无权访问 | 当前账号或会话不具备该操作权限 |
| `404 Not Found` | 资源不存在 | 确认请求路径、Base URL 与资源 ID 是否正确 |
| `429 Too Many Requests` | 请求过于频繁 | 触发限流，遵循 `Retry-After` 或使用指数退避重试 |
| `500 Internal Server Error` | 服务端内部错误 | 服务端异常，记录请求上下文并稍后重试 |
| `502 / 503 / 504` | 网关或服务暂时不可用 | 服务端维护或短暂过载，建议延迟重试 |

## 业务错误码

RESTful 接口错误响应统一包含 `error`（含 `code` 与 `description`）、`message` 与 `status_code` 字段（详见 [ApiErrorResponse](/reference/models#错误响应模型-apierrorresponse)）。以下表格记录已实测的业务错误码：

| `error.code` | `error.description` | 关联 HTTP 状态码 | 说明 | 建议处理 |
| :--- | :--- | :--- | :--- | :--- |
| `user_error` | `USER_NOT_FOUND` | `404` | 未找到对应账号（例如关闭 `automatic_account_creation` 后使用未绑定账号的 `device_id` 登录 `POST /session`） | 开启 `automatic_account_creation` 或引导用户绑定账号 |

## WebSocket 关闭码与错误帧

### 标准 WebSocket 关闭码

| 关闭码 | 含义 | 说明 |
| :--- | :--- | :--- |
| `1000` | Normal Closure | 客户端或服务端正常关闭连接 |
| `1001` | Going Away | 服务端重启或客户端离开 |
| `1008` | Policy Violation | 常见于鉴权失败或非法消息格式 |
| `1011` | Internal Error | 服务端处理消息时发生内部异常 |

### 自定义关闭码 / 业务错误帧

::: info 待补充
待补充 KARDS WebSocket 协议定义的自定义关闭码（`4000–4999`）及错误帧载荷结构。
:::

## 错误处理最佳实践

1. **区分可重试与不可重试错误**：`400`、`403`、`404` 通常由参数或权限问题引起，直接重试无效；`429` 和 `5xx` 可结合退避策略有限重试。
2. **避免 `401` 死循环**：刷新凭证失败后应停止自动重试并提示重新认证。
3. **保留排查上下文**：记录请求方法、路径、HTTP 状态码、服务端返回的错误码与 Request ID（如有），同时做好凭证脱敏。
