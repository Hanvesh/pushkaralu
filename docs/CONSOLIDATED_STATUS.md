# Consolidated Project Status

**Checked:** 12 December 2026  
**Measurement:** completion against a production-ready MVP, not against mock-up screens. A design document or static screen alone is not counted as implementation.

## Local development readiness

| Item | Status | Evidence / action needed |
|---|---|---|
| Node.js | Ready | Node.js `v26.15.0` is installed at `C:\Program Files\nodejs`. The Kiro tool shell required an explicit PATH refresh; an ordinary newly opened terminal resolves it normally. |
| npm / pnpm / Corepack | Ready | npm `11.21.3`, Corepack `0.37.0`, and repository-pinned pnpm `9.15.4` are available. |
| Workspace package installation | Complete | `pnpm install` completed and created `pnpm-lock.yaml` and `node_modules`. |
| TypeScript build / test run | Passing baseline | `pnpm lint`, `pnpm test`, and `pnpm build` completed successfully on 12 December 2026. |
| PostgreSQL/PostGIS | Not configured | Each product needs a separate database/credential. |
| Keycloak | Designed, not configured | Realm, clients, roles, MFA and claim mapper still require a local or approved environment. |
| NATS JetStream | Designed, not configured | Required before product event publishing and portal projections. |

## Shared platform

| Component | Completion | Status |
|---|---:|---|
| Architecture and product boundaries | 100% design | Architecture and end-to-end project design are documented. |
| Design system and static demonstration | 75% prototype | `implementation/` is clickable, but is not the Next.js production portal. |
| Monorepo foundation | 60% | pnpm workspace and initial package manifests exist; installation, lockfile and CI remain. |
| Contracts | 35% | Initial typed CloudEvent and JSON Schema exist. Per-domain schemas, compatibility tests and topic ACLs remain. |
| Identity and staff sign-in | 25% | Next.js/Auth.js and Keycloak integration code/design exist. No live realm/client, MFA or claim mapper is configured. |
| Event backbone / outbox worker | 10% | Outbox tables are defined for PS-01 and PS-02. No NATS publisher/consumer or DLQ exists. |
| Portal BFF and read projections | 10% | Authenticated portal scaffold exists. It has no BFF, projection database or live event feed. |
| Observability, secrets, gateway, deployment | 5% | Design decisions only. No container, Helm, Terraform, gateway or dashboard assets. |
| Security and privacy baseline | 35% | Product boundary, JWT, MFA, role/scope checks, outbox/audit approach and prohibited capabilities are represented in design/code. Threat modelling, secret management, scans and tests remain. |

## Product status

| Product | Completion | Current code/design | Main remaining work |
|---|---:|---|---|
| PS-01 JanaPravaha | 25% | NestJS skeleton, Prisma crowd schema, Keycloak JWT guard, scoped/MFA approval endpoint, outbox table, deterministic aggregate decision support and tests. | Migration, sensor/edge ingestion, persistence tests, publisher, zone map UI, calibration, manual tally workflow, device health, offline workflows. |
| PS-02 Abhaya | 18% | NestJS skeleton, Prisma incident/responder/dispatch schema, JWT guard, dispatcher/MFA/jurisdiction dispatch check, outbox table. | Sensitive PII separation, emergency intake, merge/triage, unit location/availability, ACK/SLA/escalation, agency adapters, audit table, tests, portal projection. |
| PS-03 Kalayika | 8% design | Workflow, privacy restrictions and data model are documented. | Independent service, encrypted descriptors/consent store, band lookup, matching-review UI, handover controls, child-protection timer, offline Kendra workflow. |
| PS-04 Margadarshi | 8% design | Fact-card workflow, approval and channel rules are documented. | Independent service, content/version database, translation review, two-person approval, expiry/withdrawal, public anonymous web/PWA, channel adapters. |
| PS-05 Saarathi | 8% design | Parking, traffic, shuttle and approval flows are documented. | Independent service, live map, parking/GTFS inputs, route constraints, traffic-play approval, edge fallback. |
| PS-06 Shuchi | 8% design | Facility, CSI, task and privacy flows are documented. | Independent service, IoT ingestion, task/SLA workflow, NFC verification, offline crew application, public availability view. |
| PS-07 Nirmala | 8% design | Waste, proof-of-clearance, routes and river assets are documented. | Independent service, report/task intake, routing, proof/evidence validation, weighbridge integration, offline queues. |
| PS-08 Jalanetra | 8% design | Water-quality, lab custody, aggregate health and advisory workflow are documented. | Independent service, telemetry QC, sample custody, lab workflow, advisory approval/expiry, health aggregate suppression. |
| PS-09 Sthala | 10% design | Authoritative Place ID, PostGIS and layer-governance design is documented. | First foundational product to implement next: PostGIS schema, Place ID service, layer ACLs, QA, tiles/offline packages. |
| PS-10 Samanvaya | 15% | Static prototype plus authenticated portal scaffold and design. | Projection consumer/store, correlation engine, task/playbook service, SITREP/shift handover, feed health, live map BFF. |
| PS-11 Karyasiddhi | 8% design | Works, evidence, SLA and asset design is documented. | Independent service, tamper-evident evidence store, milestones, tickets, asset custody, reconciliation, scope controls. |
| PS-12 Darshini | 8% design | Editorial, accessibility, stream and archive-moderation design is documented. | Public anonymous PWA, content workflow, accessibility gate, streaming adapter, consent moderation, safety hold. |

## Accurate completion summary

- **Designed:** all 12 products, shared platform boundaries, security and privacy rules, key workflows, API/event approach, offline/degraded behaviour, and the delivery sequence.
- **Coded:** monorepo skeleton; portal sign-in scaffold; shared event/approval types; PS-01 initial backend and safe decision support; PS-02 initial backend; Keycloak design.
- **Not yet implemented:** the majority of product services, databases/migrations, integration workers, actual portal projections, field apps, infrastructure, local containers, CI, automated verification, and deployment.

## Local-start sequence

The workspace dependencies are installed and the baseline checks pass. For a new machine:

1. Install Node.js 20 LTS or later, including npm.
2. Run `corepack enable` and install/activate `pnpm@9.15.4`.
3. From repository root run `pnpm install` to restore from `pnpm-lock.yaml`.
4. Install/configure PostgreSQL 16 with PostGIS, Keycloak, and NATS JetStream through local containers or approved local services.
5. Copy `.env.example` to `.env.local` and replace every placeholder. Do not commit it.
6. Run `pnpm --filter @pushkaralu/ps01-crowd-api prisma generate`, then create/review migrations separately for each product database.
7. Run `pnpm lint`, `pnpm test`, and `pnpm build` before starting any service.
8. Start portal/API processes only after Keycloak issuer/audience and product database URLs are configured.

The passing baseline does not replace integration tests, database migration tests, service-to-service contract tests, or operational drills. Those remain implementation work.