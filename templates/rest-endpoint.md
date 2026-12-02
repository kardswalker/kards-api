# `<接口名称 / Endpoint Title>`

<ApiBadge method="GET" /> `/path/to/endpoint`

> 简要说明该接口的功能与使用场景。 / Brief summary of what this endpoint does and when to use it.

- **Base URL**：`https://kards.live.1939api.com`
- **认证要求 / Auth**：需要 Bearer Token（见 [认证与鉴权](/guide/authentication)） / Required (see [Authentication](/en/guide/authentication))
- **限流说明 / Rate Limit**：待补充 / TBD

## 请求头 / Request Headers

请同时携带 [公共请求头](/guide/conventions) 中列出的必需字段。

| Header | 类型 / Type | 必填 / Required | 说明 / Description |
| :--- | :--- | :--- | :--- |
| `Authorization` | `string` | 是 / Yes | `Bearer <token>` |

## 路径参数 / Path Parameters

> 若无路径参数，可删除本节或注明“无 / None”。

| 参数名 / Name | 类型 / Type | 必填 / Required | 说明 / Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | 是 / Yes | 资源唯一标识 / Resource identifier |

## 查询参数 / Query Parameters

> 若无查询参数，可删除本节或注明“无 / None”。

| 参数名 / Name | 类型 / Type | 必填 / Required | 默认值 / Default | 说明 / Description |
| :--- | :--- | :--- | :--- | :--- |
| `limit` | `number` | 否 / No | `20` | 返回条数上限 / Max items to return |

## 请求体 / Request Body

> 若为 `GET` 请求或无请求体，可删除本节或注明“无 / None”。

```json
{
  "exampleField": "value"
}
```

| 字段 / Field | 类型 / Type | 必填 / Required | 说明 / Description |
| :--- | :--- | :--- | :--- |
| `exampleField` | `string` | 是 / Yes | 字段说明 / Field description |

## 响应结构 / Response

### 成功响应 / Success (`200 OK`)

响应外层遵循 [公共响应结构](/guide/conventions)（待补充具体包裹格式后更新）。

```json
{
  "exampleResult": "ok"
}
```

| 字段 / Field | 类型 / Type | 说明 / Description |
| :--- | :--- | :--- |
| `exampleResult` | `string` | 字段说明 / Field description |

### 错误响应 / Errors

通用 HTTP 状态码与业务错误码请参阅 [错误码说明](/guide/errors)。

| 状态码 / Status | 错误码 / Code | 说明 / Description |
| :--- | :--- | :--- |
| `401` | `TBD` | 凭证缺失或已过期 / Missing or expired credentials |

## 注意事项 / Notes

- 列出调用时需特别注意的边界条件、缓存策略、幂等性或字段脱敏要求。
- Document edge cases, caching behavior, idempotency, or redaction notes here.

## 调用示例 / Examples

::: code-group

```bash [cURL]
curl -X GET "https://kards.live.1939api.com/path/to/endpoint" \
  -H "Authorization: Bearer <REDACTED_TOKEN>" \
  -H "Accept: application/json"
```

```python [Python]
import requests

url = "https://kards.live.1939api.com/path/to/endpoint"
headers = {
    "Authorization": "Bearer <REDACTED_TOKEN>",
    "Accept": "application/json",
}

response = requests.get(url, headers=headers, timeout=10)
response.raise_for_status()
print(response.json())
```

```ts [TypeScript]
const response = await fetch("https://kards.live.1939api.com/path/to/endpoint", {
  method: "GET",
  headers: {
    Authorization: "Bearer <REDACTED_TOKEN>",
    Accept: "application/json",
  },
});

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}

const data = await response.json();
console.log(data);
```

:::
