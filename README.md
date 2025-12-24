# ZKS-Key Worker

Cryptographic entropy endpoint for the [ZKS-VPN](https://github.com/zks-protocol/zks-vpn) Wasif Vernam quantum-resistant encryption layer.

## ⚠️ Fallback Entropy Source

**This worker is a FALLBACK.** The primary entropy source is the **Faisal Swarm** - a peer-to-peer commitment-based entropy collection protocol where all connected peers contribute randomness.

This worker is only used when:
- No peers are connected in the room yet (bootstrap phase)
- Swarm entropy collection fails
- Single-user mode

## 🎲 Powered by LavaRand

The entropy returned by this worker uses Cloudflare's `crypto.getRandomValues()`, which is seeded by:

1. **[LavaRand](https://blog.cloudflare.com/lavarand-in-production-the-nitty-gritty-technical-details/)** - Cloudflare's famous wall of 100 lava lamps in San Francisco
2. **Chaos displays** - Pendulums (London), double pendulum (Austin), waves (Lisbon)
3. **Hardware RNGs** - Modern CPU random number generators

This provides true, physically-sourced randomness that cannot be predicted or replicated.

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

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ZKS-VPN Entropy Sources                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │  PRIMARY: Faisal Swarm (Peer-to-Peer)                       │   │
│   │  ─────────────────────────────────────────                  │   │
│   │  • Commitment-based entropy collection from all peers       │   │
│   │  • Information-theoretic security (one honest peer = safe)  │   │
│   │  • Quantum-resistant via One-Time Pad approximation         │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                              │                                      │
│                              ▼ (fallback)                           │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │  FALLBACK: ZKS-Key Worker (This Repo)                       │   │
│   │  ────────────────────────────────────────                   │   │
│   │  • Cloudflare LavaRand + Hardware RNG                       │   │
│   │  • Used when no peers available                             │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## Deployment

Deployed automatically via GitHub Actions when pushing to `main`.

Requires secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## Security

- Uses Cloudflare's cryptographically secure PRNG
- Seeded from physically-sourced entropy (LavaRand)
- CORS enabled for cross-origin requests
- No data is logged or stored
