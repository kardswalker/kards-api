# `<事件名称 / Event Name>`

<ApiBadge method="WS" /> `event_or_op_name`

> 简要说明该 WebSocket 消息/事件的用途。 / Brief description of this WebSocket message or event.

- **方向 / Direction**：`Client -> Server` 或 `Server -> Client`
- **认证要求 / Auth**：连接鉴权后可用 / Requires authenticated session
- **关联事件 / Related Events**：待补充 / TBD

## 触发条件 / Trigger Conditions

- 说明客户端何时发送该消息，或服务端在何种状态下推送该事件。
- Describe when the client sends this message or when the server emits this event.

## 消息载荷 / Payload Schema

```json
{
  "op": "event_or_op_name",
  "data": {
    "exampleField": "value"
  }
}
```

| 字段 / Field | 类型 / Type | 必填 / Required | 说明 / Description |
| :--- | :--- | :--- | :--- |
| `op` | `string` | 是 / Yes | 消息类型或操作名 / Operation or event identifier |
| `data` | `object` | 是 / Yes | 事件业务载荷 / Event payload |
| `data.exampleField` | `string` | 是 / Yes | 字段说明 / Field description |

## 预期响应或后续事件 / Expected Response or Follow-up

- 说明服务端是否返回确认帧、错误帧或触发其他推送事件。
- Describe any acknowledgement, error frame, or follow-up server event.

## 错误处理 / Error Handling

常见 WebSocket 关闭码与错误帧格式请参阅 [错误码说明](/guide/errors)。

| 错误码 / Code | 说明 / Description | 处理建议 / Action |
| :--- | :--- | :--- |
| `TBD` | 待补充 / TBD | 待补充 / TBD |

## 注意事项 / Notes

- 列出消息频率限制、断线重连时序、幂等性或敏感字段脱敏说明。
- List message rate limits, reconnection ordering, idempotency, or redaction notes.

## 示例消息 / Example Payload

```json
{
  "op": "event_or_op_name",
  "data": {
    "exampleField": "sample"
  }
}
```
