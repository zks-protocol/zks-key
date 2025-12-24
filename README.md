# ZKS-Key Worker

Cryptographic entropy endpoint for the [ZKS-VPN](https://github.com/zks-protocol/zks-vpn) Wasif Vernam quantum-resistant encryption layer.

## Purpose

This Cloudflare Worker provides cryptographically secure random bytes using the Web Crypto API (`crypto.getRandomValues()`). It serves as a fallback entropy source when:

1. No peers are connected in the Faisal Swarm
2. Swarm entropy collection fails
3. Bootstrap phase (first user in a room)

## Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/entropy` | GET | Returns cryptographic random bytes (hex encoded) |
| `/health` | GET | Health check |

### Query Parameters

- `size` - Number of random bytes to generate (default: 32, max: 1024)

### Example Response

```json
{
  "entropy": "a1b2c3d4e5f6...",
  "size": 32,
  "timestamp": "2025-12-24T13:00:00.000Z"
}
```

## Deployment

Deployed automatically via GitHub Actions when pushing to `main`.

Requires secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## Security

Uses Cloudflare's cryptographically secure PRNG which is seeded from platform-specific entropy sources.
