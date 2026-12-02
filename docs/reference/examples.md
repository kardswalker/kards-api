# 调用示例

本页提供针对 KARDS API（REST HTTP 与 WebSocket）的通用客户端调用骨架示例。

::: warning 提示
以下示例中的接口路径（`/example/endpoint`）、WebSocket 地址及 Token 均为**占位符**，用于演示请求结构、鉴权头与错误处理方式。实际调用时请替换为具体接口文档中的真实路径与有效凭证。
:::

## REST HTTP 请求示例

以下示例演示如何向 `https://kards.live.1939api.com` 发起带鉴权头的 `GET` 请求，并处理常见错误状态。

::: code-group

```bash [cURL]
curl -i -X GET "https://kards.live.1939api.com/example/endpoint" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <REDACTED_TOKEN>"
```

```python [Python]
import os
import requests

BASE_URL = "https://kards.live.1939api.com"
TOKEN = os.environ.get("KARDS_TOKEN", "<REDACTED_TOKEN>")

def fetch_example() -> dict:
    url = f"{BASE_URL}/example/endpoint"
    headers = {
        "Accept": "application/json",
        "Authorization": f"Bearer {TOKEN}",
        "User-Agent": "kards-community-client/1.0",
    }
    resp = requests.get(url, headers=headers, timeout=10)
    if resp.status_code == 429:
        retry_after = resp.headers.get("Retry-After", "5")
        raise RuntimeError(f"Rate limited, retry after {retry_after}s")
    resp.raise_for_status()
    return resp.json()

if __name__ == "__main__":
    print(fetch_example())
```

```ts [TypeScript]
const BASE_URL = 'https://kards.live.1939api.com'
const TOKEN = process.env.KARDS_TOKEN ?? '<REDACTED_TOKEN>'

async function fetchExample<T>(): Promise<T> {
  const response = await fetch(`${BASE_URL}/example/endpoint`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${TOKEN}`,
      'User-Agent': 'kards-community-client/1.0'
    }
  })

  if (response.status === 429) {
    const retryAfter = response.headers.get('Retry-After') ?? '5'
    throw new Error(`Rate limited, retry after ${retryAfter}s`)
  }

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`)
  }

  return (await response.json()) as T
}

fetchExample().then(console.log).catch(console.error)
```

:::

## WebSocket 连接示例（占位）

以下示例演示建立 WebSocket 连接、收发 JSON 消息及监听关闭事件的基础结构。

::: code-group

```python [Python (websockets)]
import asyncio
import json
import os
import websockets

WS_URL = "wss://example-ws-endpoint.invalid"  # 待补充实际 WebSocket 地址
TOKEN = os.environ.get("KARDS_TOKEN", "<REDACTED_TOKEN>")

async def main() -> None:
    headers = {"Authorization": f"Bearer {TOKEN}"}
    async with websockets.connect(WS_URL, additional_headers=headers) as ws:
        async for raw_msg in ws:
            payload = json.loads(raw_msg)
            print("Received:", payload)

if __name__ == "__main__":
    asyncio.run(main())
```

```ts [TypeScript]
const WS_URL = 'wss://example-ws-endpoint.invalid' // 待补充实际 WebSocket 地址

const ws = new WebSocket(WS_URL)

ws.addEventListener('open', () => {
  console.log('WebSocket connected')
})

ws.addEventListener('message', (event) => {
  const payload = JSON.parse(String(event.data))
  console.log('Received:', payload)
})

ws.addEventListener('close', (event) => {
  console.log(`Closed: code=${event.code}, reason=${event.reason}`)
})

ws.addEventListener('error', (error) => {
  console.error('WebSocket error:', error)
})
```

:::
