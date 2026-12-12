# Local MVP Phase Status

**Verified on:** 12 December 2026

| Phase | Status | Verified evidence | Remaining completion gate |
|---|---|---|---|
| 0 — Repository and quality baseline | In progress | Workspace dependencies installed. `pnpm lint` and `pnpm build` pass. Docker Compose configuration validates. Local environment guide and templates exist. | CI, dependency audit, format enforcement, seed/reset scripts, and clean-machine verification. |
| 1 — Shared platform foundation | In progress | PostgreSQL/PostGIS, NATS, Redis, Keycloak and Mailpit containers are running and healthy. Keycloak imported the local realm. Separate local databases exist. PS-01, PS-02 and PS-09 Prisma clients generated and schemas synchronized. Shared NATS event package exists. | NATS stream/consumer provisioning, outbox publisher, portal projection service, PS-09 seed data/migrations, product service runtime checks, and end-to-end event proof. MinIO remains an optional profile because the configured image could not be pulled from this Docker environment. |
| 2 — Priority public-safety products | Started | PS-01 and PS-02 API foundations compile. | Complete domain workflows, PS-04/05/06/08/10 services and UIs, event/projection integration, API and browser tests. |
| 3 — Remaining domain products | Not started | Product workflows and data boundaries are designed. | Implement PS-03/07/11/12 independent services, interfaces, integrations, seeds, and tests. |
| 4 — Portal and field experience | Started | Next.js portal builds and Keycloak OIDC configuration exists. | Portal BFF/projections, live map, module workflows, field PWA/offline queue, role-filtered mobile views. |
| 5 — Verification and handover | Started | Type checks, production build and decision-support unit tests pass. | API/contract/authorization/accessibility/end-to-end tests, scenario drills, coverage, security scan, runbooks, CI evidence. |

## Infrastructure verification

```text
postgres   healthy
nats       healthy
redis      healthy
keycloak   healthy; pushkaralu-2027 realm imported
mailpit    healthy
```

The status above is intentionally evidence-based. No phase is labelled complete until its completion gates have been implemented and executed.
