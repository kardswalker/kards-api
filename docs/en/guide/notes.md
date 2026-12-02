# Notes & Best Practices

Keep the following operational, security, and compliance practices in mind when integrating with the KARDS API.

## Rate Limiting & Backoff

- **Control request rate**: Avoid tight polling loops. Cache static or rarely changing resources (such as card catalog metadata) locally.
- **Exponential backoff**: When encountering `429 Too Many Requests` or `5xx` errors, honor the `Retry-After` header when present, or use exponential backoff with random jitter and a capped retry count.
- **WebSocket reconnection guard**: Apply backoff before reconnecting after disconnects to prevent reconnect storms during server restarts.

## API Stability & Schema Evolution

- Because no fixed version prefix is enforced in the URLs, response fields, paths, or behavior may evolve alongside game patches.
- Use **tolerant deserialization**: ignore unknown fields and provide safe defaults for optional properties.

## Credential Safety & Redaction

- **Never hardcode or expose secrets**: Do not embed tokens, session IDs, or cookies in client-side bundles, public repos, or issue screenshots.
- **Redact debug logs**: Strip `Authorization` headers and personal account identifiers before sharing logs.
- **Minimize credential handling**: Public community tools should avoid collecting or storing other players' login credentials whenever possible.

## Terms of Service & Compliance

- This documentation is provided strictly for educational and community-tooling reference. Always follow **1939 Games'** Terms of Service.
- Do not use these interfaces for automated farming, disrupting matchmaking, high-volume scraping, or unauthorized commercial redistribution.
