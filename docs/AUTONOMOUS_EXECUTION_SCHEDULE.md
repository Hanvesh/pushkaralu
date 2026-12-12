# Autonomous Execution Schedule — Local MVP Phases 1–5

**Scope:** dependency-ordered implementation backlog for the local, fictional-data MVP. This schedule starts after the partially complete repository baseline (Phase 0) and covers Phases 1–5 from `LOCAL_MVP_PLAN.md`.

**Status basis:** repository structure and source inspected on this schedule's creation, together with the evidence recorded in `PHASE_STATUS.md` (verified there on 12 December 2026). “Implemented” means source/configuration exists. “Complete” is reserved for a gate that has been executed and evidenced. No task below is marked MVP complete.

## Status legend

- **Complete:** its stated gate has executed successfully and has retained evidence.
- **In progress:** implementation exists but its gate is incomplete or unexecuted.
- **Not started:** no implementation evidence was found.
- **Blocked externally:** cannot proceed without a user decision, account/permission, or environmental capability. Internal implementation work is never listed as an external blocker.

## Current baseline and work already started

| Area | Current status | Evidence and boundary |
|---|---|---|
| Workspace baseline (Phase 0 prerequisite) | In progress | pnpm workspace, root build/lint/test scripts, Compose file, environment templates, and local-environment documentation exist. The status record says lint/build and Compose validation passed. CI, audit, formatting enforcement, seed/reset automation, and clean-machine evidence remain open. |
| Local dependencies | In progress | Compose defines PostgreSQL/PostGIS, NATS JetStream, Redis, Keycloak, Mailpit, and optional-profile MinIO. The status record reports the first five running and healthy and the Keycloak realm imported. This is not a one-command, clean-machine proof. |
| Identity foundation | In progress | Local Keycloak realm and portal OIDC/NextAuth configuration exist. PS-01, PS-02, and PS-09 contain bearer-token guards. Product audience, role, jurisdiction, purpose, and MFA enforcement are not yet consistently shared or proven. |
| Shared contracts | In progress | `@pushkaralu/contracts` defines operational CloudEvent, actor, and approval types. The JSON Schema also exists. Contract conformance and compatibility tests are absent. |
| Event backbone | In progress | `@pushkaralu/event-backbone` validates shared operational events, publishes through JetStream, and contains stream provisioning for operations/DLQ streams. Consumer identities, retry/DLQ handling, event browser, and executed stream proof are still open. |
| PS-01 JanaPravaha | In progress | NestJS/Prisma service, decision-support endpoint, MFA-aware approval logic, transactional outbox record, seed script, and outbox publisher source exist. It lacks the completed workflow, UI, projection proof, and required test suite. |
| PS-02 Abhaya | In progress | NestJS/Prisma service contains a guarded dispatcher assignment with transaction and outbox record. It lacks intake/triage/merge, acknowledgement/SLA/escalation, publisher/projection proof, UI, and tests. |
| PS-09 Sthala | In progress | NestJS/Prisma service and guarded place lookup exist. Place seed/migration evidence, PostGIS geometry/layer workflow, publishing events, and tests are still open. |
| Portal | In progress | The Next.js portal builds and has Keycloak OIDC authentication, sign-in, middleware, and static UI. There is no portal BFF, projection consumer/database runtime, or live product integration. |
| Other products | Not started | No service directories exist for PS-03, PS-04, PS-05, PS-06, PS-07, PS-08, PS-10, PS-11, or PS-12. The standalone clickable prototype is a demonstration aid, not a product implementation. |
| Decision support | In progress | Shared deterministic crowd recommendation code and its unit test exist. The remaining domain decision workflows and integration gates are open. |

## Dependency map

```text
Phase 0 remainder
  └─ P1.1 environment/bootstrap contract
      ├─ P1.2 identity and authorization kit
      ├─ P1.3 contracts, event backbone, outbox and consumer kit
      │   └─ P1.4 portal projection service
      └─ P1.5 PS-09 Place ID and base spatial data
          └─ P2 product increments
              └─ P3 product increments
                  └─ P4 live portal and field experience
                      └─ P5 system verification and handover
```

A product increment may be built in parallel after P1.2, P1.3, and P1.5 are complete. Phase 4 consumes completed product events and must not substitute static portal data for projection proof.

## Phase 1 — Shared platform foundation

| ID | Dependency | Task | Status | Completion gate |
|---|---|---|---|---|
| P1.1 | Phase 0 remainder | Make the local startup path repeatable: validate environment variables, add dependency health check, deterministic seed/reset orchestration, and troubleshooting steps. | In progress | From a clean clone and empty Docker volumes, documented setup plus one startup command creates healthy dependencies and seeded fictional data; health output is retained. |
| P1.2 | P1.1 | Finish the Keycloak local realm/client model and create a shared authorization kit for audience, role, Nagara/sector, purpose, classification, validity, and step-up MFA checks. Apply it to the three existing services. | In progress | Seeded users receive only intended claims; allowed and denied API requests, including MFA-required state changes, are automated and pass for PS-01, PS-02, and PS-09. |
| P1.3 | P1.1 | Complete shared error, validation, idempotency, audit-hash, CloudEvent, transactional-outbox, NATS publisher, consumer, retry, and DLQ utilities. Define topic and consumer-identity conventions. | In progress | A transaction commits exactly one outbox record; duplicate command/event delivery is harmless; invalid/sensitive shared events are rejected; retry and DLQ behavior is integration-tested. |
| P1.4 | P1.2, P1.3 | Create the separately deployed portal projection service and database. Consume a whitelisted event subset and expose role-filtered read endpoints with feed freshness and deep links. | Not started | A seeded PS-01 or PS-02 event is consumed once, produces the expected projection, and exposes source, timestamp, freshness, confidence, and action URL without portal writes to a product database. |
| P1.5 | P1.1, P1.2 | Complete PS-09: migrations, fictional Place IDs, PostGIS geometry, access classes, facility/route layers, seed data, lifecycle/QA workflow, and governed operational publication. | In progress | Authorized GIS queries and publication work with seeded geometry; restricted layer access is denied to non-stewards; a place-aware event/projection integration test passes. |
| P1.6 | P1.3 | Provision NATS streams and durable consumers during local bootstrap; add local event inspection and feed-health reporting. | In progress | Bootstrap is idempotent, named consumers exist, operations and DLQ streams are observable locally, and a failed consumer can be diagnosed from retained event metadata. |
| P1.G | P1.1–P1.6 | **Phase 1 integration gate.** | Not started | A signed-in seeded user completes a protected product transaction. Its one outbox event reaches the portal projection once and a portal read displays all required provenance fields and deep link. |

## Phase 2 — Priority public-safety products

**Entry dependencies:** P1.G. Each product uses P1.2 authorization, P1.3 integration utilities, P1.4 projection interface, and P1.5 Place IDs. Product tasks can proceed in parallel once those dependencies are met.

| ID | Dependency | Task | Status | Completion gate |
|---|---|---|---|---|
| P2.1 | P1.G | Complete PS-01 aggregate observation, low-confidence/manual-tally fallback, deterministic recommendation, officer approval, audit/outbox, API, and product UI. | In progress | API/UI/authorization tests prove fallback and MFA approval; the approved action is published and displayed through the portal projection with stale/degraded behavior. |
| P2.2 | P1.G | Complete PS-02 fictional report intake, triage/merge, dispatcher-confirmed assignment, unit ACK, SLA/escalation, masked reporter representation, API, and UI. | In progress | Tests prove correlation, masking, jurisdiction/MFA denial, assignment, ACK/SLA escalation, and event-to-portal projection. |
| P2.3 | P1.G | Build PS-04 fact-card, translation, review, named approval, mock publication, expiry, withdrawal, API, and public/staff UI. | Not started | Automated tests prove unapproved, expired, or withdrawn content cannot be published; approved lifecycle events appear in the portal. |
| P2.4 | P1.G | Build PS-05 seeded parking/shuttle/junction state, safe traffic-play recommendation, route/crowding/emergency constraints, approval/audit, API, and UI. | Not started | Tests prove unsafe plays are blocked, authorized approval is audited, and the operational event projects correctly. |
| P2.5 | P1.G | Build PS-06 facility CSI, service tasks, field acknowledgement, completion evidence, offline action queue/replay interface, API, and UI. | Not started | Network-loss/reconnect test preserves idempotent task state; stale/degraded states and portal projection are verified. |
| P2.6 | P1.G | Build PS-08 water observation/sample evidence, QC/staleness validation, advisory draft, health-officer approval/expiry, API, and UI. | Not started | QC failure or stale evidence blocks advisory; authorized approval/expiry is tested and projects to the portal. |
| P2.7 | P1.G | Build PS-10 normalisation, deduplication, correlation, incident task/playbook, SITREP, shift handover, API, and UI. Retain domain ownership through deep links/commands. | Not started | Cross-domain event fixtures correlate without direct domain writes; task/SITREP audit and handover tests pass. |
| P2.G | P2.1–P2.7 | **Phase 2 product conformance gate.** | Not started | Every priority flow has an API, UI, audit record, outbox event, portal projection, access-denied state, stale/degraded state, and automated tests. |

## Phase 3 — Remaining domain products

**Entry dependencies:** P1.G. P2.G is required before Phase 4, but Phase 3 product implementation may run alongside the latter Phase 2 increments where shared-platform interfaces are stable.

| ID | Dependency | Task | Status | Completion gate |
|---|---|---|---|---|
| P3.1 | P1.G | Build PS-03 mock missing/found case workflow, explainable candidate review, verified handover, child-protection controls, API, UI, outbox, and projection. | Not started | Tests prove no facial matching/tracking or exposed identity fields, and prove dual verification where required. |
| P3.2 | P1.G | Build PS-07 report/fill forecast, supervisor-approved task/route, mocked proof of clearance, score, API, UI, outbox, and projection. | Not started | Tests prove supervisor approval, no worker tracking, offline/degraded representation where applicable, and portal integration. |
| P3.3 | P1.G | Build PS-11 work/milestone, hashed mock evidence, reviewer decision, SLA ticket, asset reconciliation, API, UI, outbox, and projection. | Not started | Tests prove evidence integrity/audit and confirm that payment, billing, and penalty actions are unavailable. |
| P3.4 | P1.G | Build PS-12 authoring, fact/accessibility review, approval, trail/stream/archive mocks, anonymous public UI, staff UI, outbox, and projection. | Not started | Tests prove anonymous mode uses local preference only and unreviewed/inaccessible content cannot publish. |
| P3.G | P3.1–P3.4 | **Phase 3 product conformance gate.** | Not started | Each product starts independently, owns its database/outbox, has seed/demo/runbook/test coverage, publishes governed events, and appears in portal health/projection views. |

## Phase 4 — Portal and field experience

**Entry dependencies:** P2.G and P3.G. This phase integrates real local projection reads; it does not treat the static prototype as implementation evidence.

| ID | Dependency | Task | Status | Completion gate |
|---|---|---|---|---|
| P4.1 | P2.G, P3.G | Replace portal static widgets with authenticated, role-filtered queries to the projection API. Implement map, alerts, incidents, module pages, feed health, audit drawer, deep-link/command-request actions, and shift handover. | In progress | The portal renders live seeded projections for all products, filters views by role/scope, presents provenance/freshness/confidence, and has no direct product-database write path. |
| P4.2 | P2.5, P3.2, P4.1 | Deliver responsive field/PWA shell, IndexedDB queue, idempotency/retry/conflict UI, mock QR/NFC scan entry, and emergency shortcut for field products. | Not started | Browser integration tests simulate offline creation, reconnect replay, duplicate prevention, conflict display, and accessible 44px controls. |
| P4.3 | P2.3, P3.4, P4.1 | Deliver anonymous public mock experiences for PS-04 and PS-12 with accessibility and no analytics/tracking. | Not started | Browser/privacy tests verify anonymous access, no account/session requirement beyond local preferences, accessible reviewed content, and no tracking calls. |
| P4.G | P4.1–P4.3 | **Phase 4 demonstration gate.** | Not started | Each documented flow runs from sign-in to domain action to NATS event to portal projection. At least one network-loss/reconnect field journey passes in a browser test. |

## Phase 5 — Verification and handover

**Entry dependencies:** P4.G. Verification work may be introduced incrementally during earlier phases, but Phase 5 cannot close until all product and portal gates are met.

| ID | Dependency | Task | Status | Completion gate |
|---|---|---|---|---|
| P5.1 | P1.G–P4.G | Complete the test pyramid: unit, API, integration, schema/contract, authorization, browser end-to-end, accessibility, negative, and privacy tests. | In progress | Root test command produces retained passing results for every test class and every product completion item. |
| P5.2 | P5.1 | Create and run seeded scenario drills: crowd surge, emergency incident, missing child, water advisory, parking closure, sanitation backlog, edge outage, and public-message withdrawal. | Not started | Each drill has deterministic input, expected audit/event/projection outputs, and a passing automated or scripted execution record. |
| P5.3 | P5.1 | Produce coverage, dependency audit, container image scan, OpenAPI documentation, database diagrams, threat model, operational runbooks, and onboarding material. | Not started | Reports and documents are generated from the current repository; no unresolved high-severity finding remains in local MVP scope. |
| P5.4 | P5.2, P5.3 | Run the full clean-environment scripted demonstration and update status only from those results. | Not started | A fresh developer machine completes clone, environment configuration, one startup command, Keycloak sign-in, every documented demonstration, and the full automated suite. |
| P5.G | P5.4 | **Local MVP release gate.** | Not started | All 12 products plus shared platform meet the product checklist in `LOCAL_MVP_PLAN.md`; there are no known high-severity defects in MVP scope. Mark as **MVP complete**, never production ready. |

## Non-negotiable per-product completion gate

Do not mark any PS-01 through PS-12 product complete until all of the following are demonstrated locally:

1. Independently deployable service and named database/schema.
2. Keycloak audience, role, jurisdiction, and MFA checks for state-changing APIs.
3. Versioned OpenAPI endpoint, input validation, idempotency, error model, and health endpoint.
4. Transactional outbox plus CloudEvent contract test.
5. Whitelisted portal projection with source, freshness, confidence, and deep link.
6. Product UI loading, empty, access-denied, stale, degraded, offline, and error states as applicable.
7. Explicit human approval and immutable audit evidence for consequential actions.
8. Product privacy/safety boundaries verified by automated tests.
9. Fictional seed data, local demonstration, unit/API/browser tests, and an operational runbook.

## External blockers requiring user or environment input

1. **MinIO image availability in the local Docker environment.** `PHASE_STATUS.md` records that the configured MinIO image could not be pulled. Object-storage-dependent evidence workflows need either restored registry/image-pull access or a user-approved reachable local image mirror/substitute. The remainder of the MVP can proceed with the optional profile disabled.
2. **CI execution requires repository-host access only when Phase 0/Phase 5 CI evidence is due.** A GitHub Actions workflow cannot be validated or retained until the repository is hosted with Actions enabled and an authorized user grants the required repository access. This does not block local implementation or local test execution.

No production-system integration, real data, credentials, government approval, or external product decision is required for this local fictional-data MVP.
