# Godavari Pushkaralu 2027 Platform

A federated public-safety platform for Godavari Pushkaralu 2027. This repository contains the initial production-oriented foundation; it does **not** place all domains in one database or one backend.

## Repository layout

```text
apps/portal-web/                 Next.js Samanvaya read-only operations portal
services/ps01-crowd-api/         JanaPravaha: crowd aggregate and approval API
services/ps02-emergency-api/     Abhaya: emergency incident and dispatcher API
packages/contracts/              Shared CloudEvents and command DTOs
packages/decision-support/       Explainable, non-autonomous recommendations
infra/keycloak/                  Keycloak sign-in and MFA configuration guidance
docs/                            Security, deployment and product delivery design
```

The remaining products are intentionally planned as their own services under `services/ps03-*` through `services/ps12-*`. Their ownership, screens, APIs, data boundaries, and rollout order are specified in [`PROJECT_DESIGN.md`](PROJECT_DESIGN.md). They must be created by copying the secure service pattern, not folded into the portal or either initial service.

## Authentication design

- **Keycloak with OpenID Connect and MFA** is the recommended staff identity provider.
- The portal uses Auth.js only as an OIDC relying party. It does not store government passwords.
- Keycloak issues short-lived access tokens with role, organisation, Nagara, sector, and jurisdiction claims.
- Privileged operations use step-up MFA and product API enforcement. Client-side route protection is not sufficient.
- Public PS-04 and PS-12 experiences are separate anonymous applications; they do not share the staff portal session.

See [`infra/keycloak/README.md`](infra/keycloak/README.md).

## Local start

1. Install Node.js 20 LTS and pnpm 9.
2. Copy `.env.example` to `.env.local` and set non-placeholder values. Do not commit it.
3. Configure a development Keycloak realm/client according to `infra/keycloak/README.md`.
4. Run `pnpm install`.
5. Run `pnpm dev:portal`, `pnpm dev:ps01`, or `pnpm dev:ps02`.

The workspace dependencies are installed and the TypeScript lint, test, and build baseline has passed. Configure Keycloak, separate product databases, and NATS before starting services that require real integrations.

## Safety boundary

The decision-support package accepts aggregate operational values only. It can calculate and explain a crowd-risk recommendation, but it cannot trigger metering, diversion, dispatch, public messages, or any other action. The owning officer must explicitly approve a command in the owning domain service, which persists an audit record and outbox event.
