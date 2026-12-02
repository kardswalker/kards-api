# Code Examples

This page provides starter client snippets for both REST HTTP requests and WebSocket connections.

::: warning Note
The path (`/example/endpoint`), WebSocket URL, and token below are **placeholders** demonstrating headers, error handling, and structure. Replace them with real paths and credentials from the endpoint docs.
:::

## REST HTTP Example

Sending an authenticated `GET` request to `https://kards.live.1939api.com` with basic rate-limit handling:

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

## WebSocket Example (Placeholder)

Basic WebSocket connection skeleton for receiving JSON messages and logging close events:

::: code-group

```python [Python (websockets)]
import asyncio
import json
import os
import websockets

WS_URL = "wss://example-ws-endpoint.invalid"  # TBD: replace with actual WebSocket URL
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
const WS_URL = 'wss://example-ws-endpoint.invalid' // TBD: replace with actual WebSocket URL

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
