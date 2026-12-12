# Local MVP Delivery Plan — Godavari Pushkaralu 2027

## 1. Delivery objective

Deliver a locally runnable, end-to-end MVP for all 12 standalone products and the Samanvaya Operations Portal.

The MVP will use fictional data and mock integrations. It will prove the architecture, product boundaries, approval workflows, security model, event flows, portal projections, and core user journeys without connecting to real government, emergency, telecom, messaging, GIS survey, device, or public-publication systems.

**Completion standard:** a fresh developer machine can clone the repository, configure local environment values, run one startup command, sign in with a seeded Keycloak user, perform the documented demonstrations, and execute the automated test suite.

## 2. Explicit MVP boundaries

### Included

- Local Keycloak realm with role/scope claims, seeded staff users, and MFA-ready policy configuration.
- Docker Compose local services: PostgreSQL/PostGIS, NATS JetStream, Redis, MinIO, Keycloak, and mail/message stubs.
- Independent API services and separate databases for PS-01 through PS-12.
- Samanvaya portal BFF/read-projection service and authenticated Next.js portal.
- Product-specific web/mobile-responsive interfaces with fictional seed data.
- Transactional outbox, CloudEvents publication, NATS consumers, idempotency, dead-letter handling, and portal projections.
- Approved-action/audit workflow in each consequential domain.
- Offline/edge simulation for field products using browser queue and reconnect replay.
- Explainable, deterministic decision-support modules using aggregate fictional values only.
- Unit, API, contract, authorization, and critical end-to-end tests.
- Runbooks, seed/reset scripts, demo flows, architecture diagrams, and CI workflow.

### Excluded from the local MVP

- Real emergency dispatch, 108/police/fire/SDRF integration, CAP publication, SMS, WhatsApp, IVR, PA, VMS, or social channels.
- Real CCTV, video, facial recognition, device/person tracking, number-plate recognition, or production sensor ingestion.
- Real user data, phone numbers, health records, guardian contacts, photos, child cases, payment data, or vendor records.
- Production secrets, TLS certificates, RMC IAM federation, sovereign cloud/Kubernetes deployment, SIEM, legal hold, or disaster recovery implementation.
- Any automatic crowd-control, emergency dispatch, ghat closure, or public advisory action.

## 3. Architecture to implement locally

```text
                         ┌───────────────────────────┐
                         │ Next.js Samanvaya Portal   │
                         │ + Portal BFF / read API    │
                         └──────────────┬────────────┘
                                        │
                         ┌──────────────▼────────────┐
                         │ Portal projection database │
                         │        PostgreSQL          │
                         └──────────────┬────────────┘
                                        │ consumes
┌───────────┐     ┌───────────────┐     ▼
│ Keycloak  ├────►│ API gateway / │  NATS JetStream
└───────────┘     │ local routing │     ▲
                  └───────┬───────┘     │ publishes through outbox
                          │             │
        ┌─────────────────┴─────────────┴───────────────────┐
        │ PS-01 ... PS-12 independent NestJS domain APIs    │
        │ separate PostgreSQL databases/schemas + outboxes   │
        └────────────────────────────────────────────────────┘
                          │
      PostGIS · Redis · MinIO · mock notification/channel adapters
```

The portal has no direct database write connection to any product database. It consumes whitelisted aggregate/operational events and routes users to owning product screens.

## 4. Work phases

### Phase 0 — Repository and quality baseline

**Outcome:** repeatable developer workflow.

- Freeze workspace conventions, package naming, TypeScript settings, formatting, linting, test setup, environment validation, and repository scripts.
- Add `docker-compose.yml`, `.env.local.example`, health-check script, seed/reset script, and local troubleshooting guide.
- Add GitHub Actions for install, lint, test, build, schema validation, and dependency audit.
- Add a conventional commit/change-log approach and architecture decision records.

**Acceptance:** `pnpm install`, `pnpm lint`, `pnpm test`, `pnpm build`, and local dependency health checks pass from a clean machine.

### Phase 1 — Shared platform foundation

**Outcome:** common secure integration path used by every product.

- Configure local Keycloak realm, clients, role claims, Nagara/sector mapper, sample users, test MFA flow, and restricted product audiences.
- Implement shared packages for authorization, audit hashing, request idempotency, CloudEvent validation, outbox publication, NATS consumption, and error format.
- Implement NATS stream/topic conventions, consumer identities, dead-letter streams, retry policy, and local event browser.
- Implement portal projection service/database, freshness processing, and product feed-health aggregation.
- Implement PS-09 Place ID registry core, PostGIS place geometry, layer access categories, and seeded facilities/routes.

**Acceptance:** a signed-in user can call a protected product endpoint; a product transaction creates one outbox event; the event reaches the portal projection exactly once; a portal card shows source, timestamp, freshness, confidence, and deep link.

### Phase 2 — Priority public-safety products

**Outcome:** complete local core workflows for PS-01, PS-02, PS-04, PS-05, PS-06, PS-08, and PS-10.

| Product | MVP workflow | Required test/demo |
|---|---|---|
| PS-01 | Aggregate observation → explainable recommendation → officer approval → event/projection | Low-confidence manual-tally fallback and MFA approval |
| PS-02 | Fictional report → triage/merge → dispatcher-confirmed unit assignment → ACK/SLA/escalation | Masked reporter record and incident correlation |
| PS-04 | Fact card → translation → review → approver publication → expiry/withdrawal | No public action without named approval |
| PS-05 | Parking/shuttle/junction seed events → traffic play recommendation → approval | Crowding/emergency route constraint blocks unsafe play |
| PS-06 | Facility CSI → service task → field acknowledgement → completion evidence | Offline queue and reconnect replay |
| PS-08 | Water observation/sample evidence → advisory draft → health-officer approval/expiry | Stale/QC failure blocks advisory |
| PS-10 | Event normalize/deduplicate/correlate → incident task/playbook → SITREP/shift handover | Domain-owned action remains a deep link/command request |

**Acceptance:** every flow has API, UI, audit, outbox event, portal projection, access-denied state, stale/degraded state, and automated test.

### Phase 3 — Remaining domain products

**Outcome:** complete local MVP workflows for PS-03, PS-07, PS-11, and PS-12.

| Product | MVP workflow | Safety boundary |
|---|---|---|
| PS-03 Kalayika | Mock missing/found case → explainable candidate review → verified handover | No facial matching, tracking, or exposed identity fields |
| PS-07 Nirmala | Report/fill forecast → supervisor task/route approval → proof of clearance → score | Mock tags/photos only; no worker tracking |
| PS-11 Karyasiddhi | Work/milestone → hashed mock evidence → reviewer decision → SLA ticket → asset reconciliation | No payment, bill, or penalty execution |
| PS-12 Darshini | Content authoring → fact/accessibility review → approval → trail/stream/archive mock | Anonymous visitor mode; local preference only |

**Acceptance:** each product independently starts, owns a database/outbox, publishes governed events, has UI and tests, and appears in portal health/projection views.

### Phase 4 — Portal and field experience

**Outcome:** the portal becomes a real cross-product read view and field scenarios work on mobile.

- Replace fictional portal widgets with live projection API queries.
- Add role-filtered map, alerts, incidents, feed health, module pages, audit drawer, approval/deep-link actions, and shift handover.
- Add mobile/PWA shell for field task products, IndexedDB action queue, conflict/retry display, QR/NFC mock scanner, and emergency shortcut.
- Add public anonymous mock experiences for PS-04 and PS-12, with no analytics/tracking.

**Acceptance:** each demonstration flow works from sign-in to product action to NATS event to portal projection; a simulated network-loss/reconnect journey is tested.

### Phase 5 — Verification and handover

**Outcome:** credible local MVP readiness package.

- Add unit, API, integration, contract, browser end-to-end, authorization, accessibility, and negative/privacy tests.
- Add seeded fictional-event scenarios: crowd surge, emergency incident, missing child, water advisory, parking closure, sanitation backlog, edge outage, public-message withdrawal.
- Add test coverage reporting, dependency audit, container image scan, API documentation, database diagrams, threat model, operational runbooks, and onboarding guide.
- Run the full scripted demonstration and update the status document only from executed results.

**Acceptance:** clean local environment passes all checks and all documented flows, with no known high-severity defects in MVP scope.

## 5. Product completion checklist

A product moves to **MVP complete** only when all items are true:

- [ ] Independently deployable service and named database/schema.
- [ ] Keycloak audience, role, jurisdiction and MFA checks on state-changing APIs.
- [ ] Versioned OpenAPI contract, input validation, idempotency, error model, and health endpoint.
- [ ] Transactional outbox and CloudEvents contract test.
- [ ] Governed portal projection with source/freshness/confidence/deep link.
- [ ] Product UI with loading, empty, access denied, stale, degraded, offline and error states.
- [ ] Explicit human approval/audit record for every consequential action.
- [ ] Product-specific privacy restrictions verified by tests.
- [ ] Fictional seeds, local demo flow, unit/API/end-to-end tests, and runbook.

## 6. Completion reporting rules

The consolidated status will use these terms only:

- **Designed:** documented but no runnable code.
- **Started:** partial code or a skeleton exists.
- **MVP complete:** satisfies every item in the product completion checklist and is verified locally.
- **Production ready:** MVP complete plus approved real infrastructure, integrations, legal/security sign-off, drills, operational ownership, and deployment evidence.

The local MVP target can honestly mark all 12 products and the local shared platform as **MVP complete**. It must not be labelled production ready until the production requirements are separately met.

## 7. Execution order

```text
Phase 0 → Phase 1 → PS-09 core → Priority products → Remaining products
        → Portal/field integration → Verification/handover
```

The first coding increment after plan approval is Phase 0 and Phase 1: local Docker infrastructure, Keycloak realm, shared outbox/NATS packages, portal projections, and PS-09 Place IDs.
