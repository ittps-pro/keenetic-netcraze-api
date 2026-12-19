# Keenetic NetCraze API

REST API for managing Keenetic / NetCraze routers, DNS routing policies and custom-domain reverse proxies.

> **Development scaffold.** Router-side RCI mutations are disabled by default. Validate commands against the target KeeneticOS / NetCraze firmware before enabling writes.

## Stack
- Node.js 22, TypeScript (strict)
- Fastify, Zod
- Prisma + SQLite for local development
- Caddy reverse proxy
- Docker Compose

## Quick start
```bash
corepack enable
pnpm install
cp .env.example .env
pnpm db:generate
pnpm db:push
pnpm dev
```

API: http://localhost:3000  
Health: http://localhost:3000/health  
OpenAPI UI: http://localhost:3000/docs

All API routes except health and docs require `X-API-Key`.

## Safety
- Set a long random `API_KEY`.
- Router passwords must be supplied through deployment secrets; never commit credentials.
- `ALLOW_ROUTER_WRITES=false` by default.
- Restrict upstream targets to trusted networks; do not expose an unauthenticated proxy administration endpoint.
- Public deployment must use HTTPS and a strong API key.

## Modules
- Routers: register and inspect router endpoints.
- DNS routing: maintain desired-state domain lists and interface bindings.
- Domains/upstreams: map hostnames to upstream services and render Caddy configuration.
- RCI: isolated adapter; firmware-specific payloads require validation.

## Development status
This repository is the initial development baseline. RCI digest authentication, firmware-specific DNS route payloads, persistent production storage, and integration tests must be validated before production use.

## License
MIT
