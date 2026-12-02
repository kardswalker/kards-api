# Code Examples

This page provides starter client snippets for both RESTful HTTP requests and WebSocket connections.

::: warning Note
The path (`/example/endpoint`), WebSocket URL, and token below are **placeholders** demonstrating headers, error handling, and structure. Replace them with real paths and credentials from the endpoint docs.
:::

## RESTful HTTP Example

Sending an authenticated `GET` request to `https://kards.live.1939api.com` with basic rate-limit handling:

::: code-group

```bash [cURL]
curl -i -X GET "https://kards.live.1939api.com/example/endpoint" \
  -H "Accept: application/json" \
  -H "Authorization: JWT <REDACTED_JWT>"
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
        "Authorization": f"JWT {TOKEN}",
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
      Authorization: `JWT ${TOKEN}`,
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

## WebSocket Example

Connecting to `wss://ws.live.1939api.com/ws` with the raw `jwt` and `wss` subprotocol:

::: code-group

```python [Python (websockets)]
import asyncio
import json
import os
import websockets

WS_URL = "wss://ws.live.1939api.com/ws"
TOKEN = os.environ.get("KARDS_JWT", "<REDACTED_JWT>")

async def main() -> None:
    headers = {
        "Authorization": TOKEN,  # Note: raw JWT with NO "JWT " prefix
        "Origin": "http://ws.live.1939api.com",
    }
    async with websockets.connect(
        WS_URL,
        additional_headers=headers,
        subprotocols=["wss"],
    ) as ws:
        async for raw_msg in ws:
            payload = json.loads(raw_msg)
            print(f"[{payload.get('channel')}] {payload.get('message')}")

if __name__ == "__main__":
    asyncio.run(main())
```

```ts [TypeScript (Node.js)]
// Browser WebSocket API cannot set custom Authorization headers; use a server-side client like 'ws'
import WebSocket from 'ws'

const WS_URL = 'wss://ws.live.1939api.com/ws'
const jwt = process.env.KARDS_JWT ?? '<REDACTED_JWT>'

const ws = new WebSocket(WS_URL, ['wss'], {
  headers: {
    Authorization: jwt, // Note: raw JWT with NO "JWT " prefix
    Origin: 'http://ws.live.1939api.com'
  }
})

ws.on('open', () => console.log('WebSocket connected'))
ws.on('message', (data) => {
  const payload = JSON.parse(data.toString())
  console.log('Received:', payload)
})
ws.on('close', (code, reason) => {
  console.log(`Closed: code=${code}, reason=${reason.toString()}`)
})
```

:::
