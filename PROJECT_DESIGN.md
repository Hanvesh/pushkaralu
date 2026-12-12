# Godavari Pushkaralu 2027 — End-to-End Project Design

**Architecture authority:** `pushkaralu-standalone-platform-architecture.md`  
**Design status:** Foundation design, ready for phased implementation  
**Primary principle:** Each product owns its workflow and transactional data. Samanvaya and the Operations Portal consume purpose-limited read projections only.

## 1. Product landscape

```text
Public / staff / field users
             │
   ┌─────────┼───────────────────────────────────────────┐
   │         │                                           │
Standalone domain products                         Samanvaya Portal
PS-01 ... PS-12                                    Read-only BFF / projections
   │         │                                           │
   └─────────┴──── API gateway + IAM + event backbone ───┘
                         │
  PostgreSQL / PostGIS · Redis · Object storage · audit · notifications
                         │
       Edge hubs / offline PWAs / device and sensor gateways
```

| Product | Users | Primary job | Product-owned decision |
|---|---|---|---|
| PS-01 JanaPravaha | Sector officer, police, ICCC | Measure aggregate crowd risk | Metering, diversion, holding-area release |
| PS-02 Abhaya | Dispatcher, responder commander | Triage and dispatch emergencies | Unit dispatch and agency escalation |
| PS-03 Kalayika | Kendra officer, child-protection officer | Reunite missing/found people safely | Candidate and handover verification |
| PS-04 Margadarshi | Content author, department approver | Publish verified pilgrim information | Public-message approval and withdrawal |
| PS-05 Saarathi | Traffic officer, parking/shuttle controller | Manage parking, traffic, and shuttles | Diversion plays and VMS message approval |
| PS-06 Shuchi | Sanitation supervisor, field crew | Keep facilities clean and available | Service-task assignment and closure |
| PS-07 Nirmala | Waste supervisor, route crew | Clear waste and protect river areas | Task merge, route, and clearance approval |
| PS-08 Jalanetra | Health officer, laboratory analyst | Monitor water and health aggregates | Advisory approval and expiry |
| PS-09 Sthala | GIS steward, surveyor | Govern places, geometry, and layers | GIS QA and publication |
| PS-10 Samanvaya | ICCC commander, duty officer | Coordinate cross-domain operations | Task coordination and SITREP approval |
| PS-11 Karyasiddhi | Works officer, vendor manager | Govern works, SLA, and assets | Evidence review and SLA escalation |
| PS-12 Darshini | Heritage editor, accessibility reviewer | Deliver accessible heritage experience | Content and archive moderation approval |

## 2. Shared experience design

### 2.1 Design rules

- Telugu-first labels with visible English equivalents and an immediate language switch.
- Every operational card exposes **source, last update, freshness, confidence, owner, and classification**.
- Severity always includes text and an icon: P1 Critical, P2 High, P3 Medium, P4 Information.
- Critical buttons are verbs, name their effect, and require a review step. Examples: `Approve diversion`, `Send dispatch`, `Publish advisory`.
- Mobile field screens use minimum 44px controls, explicit offline state, scan entry points, queued-action count, and safe retry.
- Sensitive products default to masks and aggregates. Access requests require a purpose and create an audit entry.
- The portal shows no action that could silently dispatch, publish, close a ghat, or access personal data.

### 2.2 Shared page and component catalogue

| Component | Required behaviour |
|---|---|
| Application shell | Role, jurisdiction, language, IST clock, notification count, network/edge state |
| Provenance strip | Source, update time, freshness state, confidence, data classification |
| Severity badge | P1–P4 plus icon and text, never colour alone |
| Place chip | PS-09 Place ID, Telugu/English place name, deep link to allowed map view |
| Approval drawer | Action, evidence, approver, scope, reason, expiry, audit timeline, explicit confirmation |
| Task card | Owner, SLA, state, offline/queued state, evidence requirement, escalation |
| Empty/degraded state | What is unavailable, last known value, fallback procedure, refresh/retry control |
| Map popover | Place, current status, source, freshness, confidence, related actions |
| Audit trail | Actor, role/scope, time, before/after state, justification, integrity reference |
| Bilingual label | Telugu primary, English secondary, accessible single-label announcement |

### 2.3 Roles and scopes

Every authorization decision evaluates: **identity, role, organisation, Nagara, sector, product, purpose, data classification, and validity period**.

| Role | Typical scope | Cannot do |
|---|---|---|
| ICCC commander | All operational projections | Write to a domain database |
| Duty officer | Assigned Nagara/incident | Publish public content or dispatch without owning-product delegation |
| Sector officer | Assigned sectors | View other-sector sensitive data |
| Dispatcher | PS-02 assigned jurisdiction | Access PS-03 case descriptors without purpose grant |
| Public-information approver | PS-04, assigned language/department | Publish unapproved/out-of-date facts |
| GIS steward | PS-09 authorised layers | Publish restricted layers publicly |
| Field worker | Assigned tasks | Browse unrelated dashboards or personal cases |

## 3. Product information architecture

### PS-01 JanaPravaha
`Overview → Live zone map → Alert detail → SOP recommendation → Approval history → Edge/device health`

Core state: density zone, flow, forecast, confidence, camera/edge degradation, approved action. Display aggregates only.

### PS-02 Abhaya
`Intake queue → Incident workspace → Triage → Recommended units → Dispatcher confirmation → Response timeline → Closure`

Core state: report, merged incident, priority, location confidence, dispatch, acknowledgement SLA, agency escalation. Mask reporter details.

### PS-03 Kalayika
`Kendra queue → Missing/found case → Candidate review → Announcement draft → Handover checklist → Child-protection escalation`

Core state: case risk, Kendra, progress timer, explainable candidate score, officer decision, mandatory dual verification for children. No facial matching.

### PS-04 Margadarshi
`Fact-card registry → Authoring → Translation → Review → Approval → Channel publication → Expiry/withdrawal → Rumour review`

Core state: content version, validity, language completeness, approval chain, channel delivery health, rollback target.

### PS-05 Saarathi
`Mobility map → Parking board → Shuttle board → Junction queue → Recommended play → Approval/audit`

Core state: capacity, occupancy, queue reach, ETA/headway, forecast, route constraint, approved diversion/VMS action.

### PS-06 Shuchi
`Facility map → Service queue → Task assignment → Field checklist/NFC → SLA escalation → Public availability`

Core state: facility availability, non-identifying CSI reasons, task status, service verification, route alternative, offline sync.

### PS-07 Nirmala
`Compartment map → Reports → Collection queue → Route proposal → Proof of clearance → Weighbridge → Nirmala score`

Core state: fill/forecast, waste class, route constraint, proof validation, tonnage, backlog, river-asset status.

### PS-08 Jalanetra
`Water map → Station detail → Field test → Sample custody → Lab results → Health aggregate → Advisory evidence ladder`

Core state: observation QC, sample stage, threshold, nowcast uncertainty, advisory draft, health-officer decision, expiry.

### PS-09 Sthala
`GIS catalogue → Place editor → Survey capture → QA queue → Layer access → Facility lifecycle → Offline package`

Core state: Place ID, geometry version, lifecycle, QA result, publication state, access class, freshness.

### PS-10 Samanvaya
`Command overview → Alert inbox → Incident workspace → Playbook → Task board → SITREP → Shift handover → Feed health`

Core state: normalised event, correlation, priority explanation, task/SLA, decision record, feed/edge status. This product coordinates but does not override product ownership.

### PS-11 Karyasiddhi
`Works register → Milestone → Sakshi evidence → Quality review → SLA/ticket → Asset registry → Reconciliation`

Core state: milestone, evidence integrity, review result, SLA timer, vendor response, asset custody. Never performs payment or bill approval.

### PS-12 Darshini
`Content registry → Editorial workflow → Accessibility review → Trail/guide → Stream control → Archive moderation`

Core state: content version, accessibility completeness, approval state, safety hold, stream health, consent/moderation state.

## 4. System boundaries and APIs

### 4.1 Request paths

```text
Browser/PWA → WAF/API gateway → product API → product database
                                       │
                                  transactional outbox
                                       │
                              signed CloudEvents 1.0
                                       │
                                 event backbone
                                       │
                      product consumers + portal projections
```

- Products expose versioned OpenAPI 3.1 endpoints behind the gateway.
- Products publish a transactional outbox event after a committed workflow state change.
- The portal consumes only whitelisted `aggregate` and `operational` event fields.
- A portal action is a deep link or a governed command request to the owning API. It never has direct database access.
- Personal or restricted events use isolated topics, purpose grants, expiry, and explicit audit records.

### 4.2 Required endpoints per product

| Endpoint | Contract |
|---|---|
| `GET /health` | Availability, dependencies, build/version, edge-sync state |
| `GET /v1/status` | Role-filtered current operational projection |
| `GET /v1/{resource}` | Product-owned resource with scoped access checks |
| `POST /v1/{resource}/{action}` | Explicit state transition with idempotency key and audit reason |
| `GET /v1/audit/{resourceId}` | Authorised immutable audit timeline |
| `GET /v1/openapi.json` | Versioned OpenAPI definition |

### 4.3 Event contract

Every event must have CloudEvents 1.0 fields plus the architecture’s mandatory fields: `placeId`, `classification`, `severity`, `confidence`, `freshnessSeconds`, `correlationId`, `schemaVersion`, and `actionUrl`.

See [`contracts/cloudevent-operational-event.schema.json`](contracts/cloudevent-operational-event.schema.json) for the initial validation schema.

## 5. Data design

| Storage class | Owner | Design choice |
|---|---|---|
| Transactional workflow records | Product | Separate PostgreSQL databases/schemas per product |
| Spatial master data | PS-09 | PostGIS, versioned geometry and public/operational/restricted layers |
| Portal projections | Portal platform | Separate read database, no transactional domain writes |
| Telemetry history | Product/platform | TimescaleDB or ClickHouse, partitioned by observed time and source |
| Evidence/media | Product | Encrypted object store, retention and legal hold by classification |
| Cache/short-lived state | Product | Redis, never the system of record |
| Identity | Shared platform | Keycloak OIDC, MFA, role and jurisdiction claims |

No system may query another product’s private tables. PS-02 and PS-03 use separate encrypted schemas/databases and publish minimum necessary operational events only.

## 6. Offline and degraded-mode design

| Situation | Field behaviour | Central behaviour |
|---|---|---|
| Field device offline | Queue signed task actions and evidence locally; show action age; retry with deduplication key | Last known state is marked stale |
| Nagara backhaul loss | Local edge queue, map package, approved SOPs, radio/SMS fallback | Portal shows feed degraded and fallback owner |
| Source feed delayed | Do not extrapolate as live; mark stale/unverified | Alert a designated feed owner |
| Portal unavailable | Use standalone products directly | Products remain independently usable |
| Public channel outage | PS-04 retains approved content and records delivery failure | Show channel health and fallback channel |

## 7. Delivery design

### Phase A — shared foundation

1. Establish RMC-controlled Git repositories, environments, key management, audit ownership, and incident process.
2. Build Keycloak realm, MFA, roles/scopes, API gateway, observability baseline, secrets, and CI/CD templates.
3. Deliver PS-09 Place ID registry, base layers, access classes, and offline map packages.
4. Publish event schema, topic conventions, test fixtures, contract compatibility checks, dead-letter policy, and conformance kit.

### Phase B — priority operational products

Build PS-01, PS-02, PS-04, PS-05, PS-06, PS-08, and PS-10 with independent APIs, workflow stores, audit/outbox, health endpoints, and field/offline experience.

### Phase C — programme products and public experience

Build PS-03, PS-07, PS-11, and PS-12. Integrate through tested contracts, not direct database access.

### Phase D — portal and drills

Connect minimal portal projections first: status, map layers, alert inbox, service health, and deep links. Add approved cross-domain coordination after domain conformance tests pass. Run drills for crowd surge, emergency response, water advisory, missing child, parking closure, edge outage, and public-message rollback.

## 8. Definition of done

A product increment is ready only when it has:

- A named product owner, user role, Place ID policy, and data-classification assessment.
- Mobile/desktop design for loading, empty, access-denied, offline, stale, and degraded states.
- OpenAPI contract, event schema, test fixture, idempotency strategy, outbox publisher, and consumer contract test.
- Role/scope checks, MFA for privileged actions, immutable audit record, retention rule, and security test.
- Accessibility review for keyboard use, focus visibility, screen-reader labels, contrast, Telugu rendering, and 200% text scaling.
- Incident fallback instructions, health endpoint, dashboards, alerts, and operational runbook.
- Human-approval and rollback behaviour for every consequential action.
