# Base44 Dev Environment

## Stack
- **vinext** (Next.js-compatible on Vite 8) + Cloudflare Workers runtime via `@cloudflare/vite-plugin`
- React 19, Tailwind CSS 4, Drizzle ORM (no D1/R2 bindings configured — `.openai/hosting.json` has `d1: null, r2: null`)
- Node >= 22.13

## Running the app
```
docker compose -f docker-compose.base44.yml up -d
```
The dev server (vinext/Vite) runs on port 5173, mapped to host port 3000.

## Critical gotcha: `--hostname` not `--host`
Vinext's CLI uses `--hostname` (not Vite's `--host`). Passing `--host` is silently ignored — the
server falls back to `"localhost"`, which on this container resolves to **IPv6 `::1` only**.
Docker's IPv4 port-forward then can't reach it and connections are reset. **Always use
`--hostname 0.0.0.0`** in the compose command.

`buildViteConfig` in `vinext/dist/cli.js` passes `server: { host }` as **inline config** to
`vite.createServer()`, which overrides `server.host` from `vite.config.ts`. The `server.allowedHosts`
setting in `vite.config.ts` is still respected (deep merge). `vite.config.ts` sets
`allowedHosts: true` so the preview's external hostname is accepted.

## Dev origin check — CRITICAL
`vinext/dist/server/dev-origin-check.js` (`validateDevRequest`) blocks cross-origin requests
unless: no Origin header, localhost/127.0.0.1/::1, subdomain of localhost, Origin matches Host,
or in `allowedDevOrigins`.

**The preview proxy sends a Host header that differs from the browser's Origin header** (the proxy
uses an internal hostname, not the preview URL). So Origin ≠ Host, and the browser's module
import requests (which carry an `Origin` header) get blocked. Without the hydration entry module,
React never hydrates — the page renders as static HTML: no buttons work, no 3D viewer.

**Fix:** `next.config.ts` adds `allowedDevOrigins: ['3000-' + process.env.BASE44_PUBLIC_HOST_SUFFIX]`
so the preview origin is explicitly allowed. The env var is passed via the compose `environment:`
block. Server must be restarted after changing `next.config.ts` (not hot-reloaded).

## Verification
- `curl -H "Host: external.example" http://localhost:3000/` → 307 redirect to `/en`
- `curl -H "Host: external.example" http://localhost:3000/en` → 200 with real HTML
- Dev server logs show `Network:` line (bound to 0.0.0.0), not just `Local:`

## No external secrets required
The app has no D1/R2 bindings and no external API dependencies. No secrets needed to boot.
