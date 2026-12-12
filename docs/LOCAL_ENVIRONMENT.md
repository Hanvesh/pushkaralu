# Local MVP Environment

## Prerequisites

- Docker Desktop running in Linux container mode.
- Node.js 20+ and Corepack-enabled pnpm 9.15.4.
- Workspace dependencies installed with `pnpm install`.

## Start platform dependencies

```powershell
Copy-Item .env.local.example .env.local
# Replace AUTH_SECRET before using the portal.
docker compose up -d
docker compose ps
```

Local endpoints after healthy startup:

| Service | Address | Local-only credentials |
|---|---|---|
| Keycloak | http://localhost:8081 | admin / `admin-local-only` |
| NATS monitoring | http://localhost:8222 | no local login |
| MinIO console | http://localhost:9001 | minioadmin / `minioadmin-local-only` |
| Mailpit | http://localhost:8025 | no local login |
| PostgreSQL | localhost:5432 | pushkaralu / `pushkaralu_local_only` |

The Keycloak realm import includes fictional local users with password `LocalMvpOnly!2027`:

- `commander.local`
- `dispatcher.local`
- `sector.local`

These accounts, passwords, ports, and compose configuration are development-only. They must never be deployed or used outside a local machine.

## Database and service startup

```powershell
pnpm --filter @pushkaralu/ps01-crowd-api exec prisma generate
pnpm --filter @pushkaralu/ps02-emergency-api exec prisma generate
pnpm --filter @pushkaralu/ps09-gis-api exec prisma generate
pnpm dev:ps01
pnpm dev:ps02
pnpm dev:ps09
pnpm dev:portal
```

Migrations and fictional seed data are the next implementation increment. Do not run `prisma db push` against any non-local database.

## Stop and reset

```powershell
docker compose down
docker compose down -v   # Deletes local-only databases, streams, and object data.
```

Use the second command only when intentionally resetting fictional local data.
