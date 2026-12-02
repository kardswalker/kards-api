# 公共请求头与响应结构

为保持各模块文档简洁，REST HTTP 接口的通用请求头、方法约定与响应包裹结构统一在此说明。

## 公共请求头

| Header | 必填 | 示例值 | 说明 |
| :--- | :--- | :--- | :--- |
| `Accept` | 推荐 | `application/json` | 期望服务端返回 JSON 格式响应 |
| `Content-Type` | 有请求体时必填 | `application/json; charset=utf-8` | 提交 JSON 请求体时必须声明 |
| `Authorization` | 需鉴权接口必填 | `Bearer <token>` | 认证凭证（具体格式见 [认证与鉴权](/guide/authentication)） |
| `User-Agent` | 推荐 | `kards-community-client/1.0` | 标识客户端类型与版本 |
| `X-Client-Version` | 待补充 | `TBD` | 若服务端校验客户端版本头，待补充具体名称与格式 |

## HTTP 方法约定

文档中统一使用彩色徽章标识接口协议与 HTTP 方法：

- <ApiBadge method="GET" /> 获取资源或查询列表，应保持幂等且不产生副作用。
- <ApiBadge method="POST" /> 创建资源、执行动作或提交查询载荷。
- <ApiBadge method="PUT" /> 全量替换目标资源。
- <ApiBadge method="PATCH" /> 局部更新目标资源字段。
- <ApiBadge method="DELETE" /> 删除指定资源或注销会话。
- <ApiBadge method="WS" /> WebSocket 实时消息或双向事件。

## 响应包裹结构

::: info 待补充
以下 JSON 结构为通用包裹占位模板，具体外层字段名（例如是否直接返回业务对象，或包裹在 `data` / `status` / `error` 中）将在核对真实接口响应后补充。
:::

### 成功响应示例（占位）

```json
{
  "data": {},
  "meta": {
    "requestId": "req_placeholder"
  }
}
```

### 错误响应示例（占位）

```json
{
  "error": {
    "code": "ERROR_CODE_PLACEHOLDER",
    "message": "Human-readable error description"
  }
}
```

## 数据格式约定

| 数据类型 | 约定格式 | 说明 |
| :--- | :--- | :--- |
| **时间戳** | 待补充（ISO 8601 UTC 或 Unix 秒/毫秒） | 在具体模型与接口文档中注明单位与时区 |
| **字符编码** | `UTF-8` | 所有请求与响应文本均采用 UTF-8 |
| **空值处理** | `null` 或省略字段 | 会在 [数据模型](/reference/models) 中标注可选与可空性 |
| **分页方式** | 待补充（Offset/Limit 或 Cursor） | 具体列表接口中给出分页参数与返回结构 |
