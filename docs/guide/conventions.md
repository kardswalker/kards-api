# 公共请求头与响应结构

为保持各模块文档简洁，RESTful HTTP 接口的通用请求头、方法约定与响应包裹结构统一在此说明。

## 公共请求头

| Header | 必填 | 示例值 | 说明 |
| :--- | :--- | :--- | :--- |
| `Accept` | 推荐 | `application/json` | 期望服务端返回 JSON 格式响应 |
| `Content-Type` | 有请求体时必填 | `application/json; charset=utf-8` | 提交 JSON 请求体时必须声明 |
| `Authorization` | 需鉴权接口必填 | `JWT <jwt>` | 认证凭证，使用 `JWT ` 前缀（见 [认证与鉴权](/guide/authentication)） |
| `User-Agent` | 推荐 | `kards/++UE5+Release-5.6-Fork-CL-0 (http-eventloop) Windows/10.0.19045.1.256.64bit` | 官方 UE5 客户端会自动按引擎版本与玩家操作系统、位数动态生成该标识；第三方客户端可使用自定义 `User-Agent` |
| `Accept-Encoding` | 推荐 | `deflate, gzip` | 官方客户端支持压缩传输 |
| `X-Api-Key` | 推荐 | `1939-kards-<app_key>:Kards 1.61.27589.launcher` | 客户端应用标识与游戏版本/渠道头（冒号左侧为应用 Key，右侧为 `Kards <version>.<channel>`） |

## HTTP 方法约定

文档中统一使用彩色徽章标识接口协议与 HTTP 方法：

- <ApiBadge method="GET" /> 获取资源或查询列表，应保持幂等且不产生副作用。
- <ApiBadge method="POST" /> 创建资源、执行动作或提交查询载荷。
- <ApiBadge method="PUT" /> 全量替换目标资源。
- <ApiBadge method="PATCH" /> 局部更新目标资源字段。
- <ApiBadge method="DELETE" /> 删除指定资源或注销会话。
- <ApiBadge method="WS" /> WebSocket 实时消息或双向事件。

## 响应包裹结构

::: info 已实测与待补充说明
- **公开配置与根路由接口**：目前已实测的 [`GET /config`](/rest/system) 与 [`GET /`](/rest/system#获取根路由与服务发现) 均**直接返回顶层 JSON 对象**，不包含 `data` 等外层包裹字段。
- **其余接口**：下方 JSON 结构仍为通用包裹占位模板，其他业务或错误响应的具体外层结构将在核对更多接口样本后更新。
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

### 错误响应示例（已实测）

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

## 数据格式约定

| 数据类型 | 约定格式 | 说明 |
| :--- | :--- | :--- |
| **时间戳** | `ISO 8601 UTC` | 例如 `2026-11-27T14:39:50Z` 或微秒精度 `2026-12-02T07:44:25.011847Z` |
| **字符编码** | `UTF-8` | 所有请求与响应文本均采用 UTF-8 |
| **空值处理** | `null` 或省略字段 | 会在 [数据模型](/reference/models) 中标注可选与可空性 |
| **分页方式** | 待补充（Offset/Limit 或 Cursor） | 具体列表接口中给出分页参数与返回结构 |
