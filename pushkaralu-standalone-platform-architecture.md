# Godavari Pushkaralu 2027: Standalone Products and Unified Operations Platform

## Objective

Build the 12 proposals as independently deployable, independently owned products while giving authorized users a single secure web view of the event.

The recommended model is a **federated programme platform**:

- Each proposal has its own frontend, API, domain database, release cycle, operational workflows, and edge/offline capability where applicable.
- The **Pushkaralu Operations Portal** gives the ICCC and authorized departments one web view of alerts, maps, status, tasks, decisions, and system health.
- Domain applications remain the source of truth.
- The unified portal consumes approved event projections and APIs. It never writes directly to a domain database.
- Sensitive personal data remains inside the owning system, especially PS-02 Abhaya and PS-03 Kalayika.

> **Core rule:** each domain owns and writes its own data. The unified portal reads governed, minimal, purpose-specific projections.

---

# 1. Stitch prompt

Use the following prompt in Stitch to produce the central unified web application design.

```text
Design a responsive, Telugu-first, multilingual web application named:

“Godavari Pushkaralu 2027 | Samanvaya Operations Portal”

This is an Integrated Command and Control web portal for a large religious pilgrimage event. It provides one secure operational view across 12 independently deployed systems. Each system remains a separate application, but authorized users can view its live operational status, alerts, tasks, maps, trends, and approved actions from this portal.

Primary users:
1. ICCC commander
2. ICCC duty officer
3. Nagara / sector operations officer
4. Police and traffic officer
5. Health and water-quality officer
6. Sanitation and waste supervisor
7. Emergency dispatcher
8. GIS administrator
9. Public-information approver
10. Works and asset officer

Design principles:
- Telugu-first interface, with English as a visible language switch.
- Highly accessible: WCAG AA contrast, keyboard navigation, screen-reader labels, large touch targets, visible focus states.
- Desktop-first command-centre layout, but fully responsive for tablets and field devices.
- Serious public-safety visual style, not a consumer dashboard.
- Use a calm government operations aesthetic: off-white background, deep navy, Godavari river blue, safety amber, emergency red, operational green.
- Do not use excessive gradients, glass effects, gamification, stock photos, or decorative charts.
- Use clear colour-independent labels and icons for severity.
- Every critical action requires a confirmation step and displays approval/audit information.
- All displayed data has source, timestamp, freshness status, confidence, and owner.
- Show stale or unverified data clearly.
- Never display personal data by default. Use masked data and access-request patterns for sensitive incident information.

Create the following screens and reusable components.

1. Secure sign-in screen
- Government / RMC identity login
- MFA verification
- Telugu and English language selection
- Accessibility controls: text size, contrast, screen-reader mode
- Short privacy and authorized-use notice

2. Unified command dashboard
- Header: event name, current date/time in IST, selected Nagara, language, user role, notification centre, network health.
- Left navigation:
  - Overview
  - Live Map
  - Alerts
  - Incidents
  - Crowd
  - Emergency
  - Missing Persons
  - Information
  - Mobility
  - Sanitation
  - Waste
  - Water Quality
  - GIS
  - Works and Assets
  - Heritage and Public Experience
  - Reports
  - System Health
- Main dashboard:
  - Event health summary cards:
    - Active P1 alerts
    - Active incidents
    - Crowd red zones
    - Emergency dispatches awaiting acknowledgement
    - Parking occupancy
    - Sanitation blocks requiring action
    - Waste backlog
    - Water advisories
    - Overdue works / SLA breaches
  - Large live operational map with layers, place labels, hazard icons, sector boundaries, ghats, emergency routes, parking, toilets, water points, and active advisories.
  - Alert timeline showing source system, severity, place, age, acknowledgement owner, and current state.
  - “Needs command decision” panel for pending approvals.
  - “Feed health” strip showing all 12 source systems, last received event, freshness, and degraded/offline status.
  - Shift handover summary panel.

3. Live map screen
- Full-screen PostGIS-style operations map.
- Layer picker with:
  - Crowd density
  - Emergency incidents
  - Missing-person Kendras
  - Parking and shuttle movement
  - Toilet and sanitation status
  - Waste collection status
  - Water-quality advisories
  - Works and temporary assets
  - Public help points
  - Heritage trails and accessibility routes
  - Restricted operational layers
- Map popover must show:
  - Place ID
  - Place name in Telugu and English
  - Current operational status
  - Source system
  - Last updated time
  - Confidence / freshness
  - Open relevant module action
- Support filters by Nagara, sector, place type, severity, and data freshness.

4. Unified alerts inbox
- Priority categories: P1 Critical, P2 High, P3 Medium, P4 Information.
- Queue view with filters for source system, geography, status, priority, time, and assigned officer.
- Alert cards include:
  - Severity
  - Source product
  - Place
  - Trigger explanation
  - Recommended SOP
  - Time since raised
  - Acknowledgement state
  - Related alerts and incidents
- Alert detail drawer:
  - Timeline
  - Source evidence summary
  - Related map location
  - Recommended playbook
  - Approval history
  - Assign, acknowledge, escalate, merge, resolve actions
- Use human approval controls. Do not show automatic dispatch or automatic public alerting.

5. Incident coordination screen
- Incident workspace with incident number, severity, commander, place, agencies, and current operational status.
- Timeline of reports, tasks, updates, decisions, and communications.
- Task board with Assigned, Acknowledged, In Progress, Blocked, Completed.
- Show responder availability without exposing unnecessary personal data.
- Include response SLA timers and escalation states.
- Include an “Issue approved advisory” flow that sends a draft to the public-information approval workflow.

6. Module landing pages
Create one reusable template and demonstrate tailored versions for these modules:
- JanaPravaha: Crowd and congestion
- Abhaya: Emergency and dispatch
- Kalayika: Lost-person reunification
- Margadarshi: Pilgrim information
- Saarathi: Traffic, parking, and shuttle movement
- Shuchi: Toilet and sanitation operations
- Nirmala: Waste management
- Jalanetra: Bathing-water and public-health monitoring
- Sthala: GIS atlas
- Samanvaya: ICCC coordination
- Karyasiddhi: Works, vendors, and assets
- Darshini: Heritage, accessibility, and public experience

Each module page should have:
- Live module KPI cards
- Operational map or place-based view
- Alerts and tasks
- Status trend
- Source freshness
- “Open standalone application” button
- “View integration history” button
- Contextual actions based on role
- No duplicated full functionality from the standalone product

7. Crowd module screen
- Density zones on map using green, amber, red, and black states.
- Display density, flow direction, trend, forecast time-to-red, confidence, and recommended SOP.
- Show only aggregate metrics; no camera footage and no individual tracking.
- Include officer approval workflow for diversion, metering, PA message, or closure recommendation.

8. Emergency module screen
- Incident intake queue, live dispatch map, responder-unit availability, SLA countdowns, and response timeline.
- Mask caller phone numbers and sensitive details.
- Clear emergency lane and nearest-resource map.
- Include escalation to police, ambulance, fire, SDRF, and health agencies.

9. Missing-person module screen
- Privacy-protected case list.
- Display minimum required data only.
- Case progress, Kendra location, assigned officer, matching confidence, and mandatory handover verification checklist.
- Clearly mark child-protection cases.
- Do not include facial recognition, person tracking, or exposed identity information.

10. Public-information approval screen
- Fact-card review workflow.
- Draft, review, approved, published, expired, withdrawn states.
- Multilingual content preview: Telugu, English, Hindi, and additional language tabs.
- Publishing channels: web, WhatsApp, IVR, SMS, PA script, VMS board, help desk.
- Display content source, owner, approver, validity, and expiry.
- Include emergency publish, rollback, and kill-switch patterns.

11. System-health screen
- Show the 12 standalone applications as service cards.
- Each card shows availability, API health, event freshness, edge-node status, data latency, pending failures, and escalation owner.
- Include broker health, API gateway health, map-tile availability, IAM health, notification delivery, and edge hub health.
- Use a clear degraded-mode indicator and recommended fallback procedure.

12. Mobile and tablet field view
- Simplified task inbox.
- Offline status.
- QR/NFC scan action.
- Map with place lookup.
- Task acknowledgement and evidence upload.
- Emergency escalation shortcut.
- Large controls suitable for outdoor use.

Reusable components:
- Severity badge
- Data freshness badge
- Source-system badge
- Place ID chip
- Approval status chip
- Incident timeline
- SOP recommendation card
- Audit trail drawer
- Map-layer control
- Health indicator
- Offline sync indicator
- Bilingual label component
- Empty, loading, degraded, and access-denied states

Use realistic fictional operational data for Godavari Pushkaralu 2027.
Show all timestamps in IST.
Use “Source: <system> | Updated: <time> | Confidence: <level>” consistently.
Create desktop screens first, followed by responsive tablet and mobile variants.
```

---

# 2. Architecture

## 2.1 Architecture choice

Use a **shared platform foundation plus independently deployable domain products**.

Do not create one database or one large backend for all 12 projects. That would make upgrades, security, data retention, and departmental ownership difficult.

```text
                              ┌─────────────────────────────┐
                              │ Pushkaralu Operations Portal │
                              │ Web shell + BFF / read API   │
                              └──────────────┬──────────────┘
                                             │
                  ┌──────────────────────────┼──────────────────────────┐
                  │                          │                          │
          ┌───────▼────────┐       ┌─────────▼─────────┐      ┌────────▼────────┐
          │ Unified read    │       │ GIS / map services │      │ ICCC coordination│
          │ projections     │       │ PS-09              │      │ PS-10            │
          └───────┬────────┘       └───────────────────┘      └─────────────────┘
                  │
        ┌─────────▼──────────────────────────────────────────────────────────┐
        │ Event backbone: NATS JetStream or Apache Kafka                      │
        │ CloudEvents 1.0, schema registry, dead-letter streams, replay      │
        └─────────┬──────────────────────────────────────────────────────────┘
                  │
 ┌────────────────┼─────────────────────────────────────────────────────────────┐
 │                │ Independent domain applications                              │
 │ PS-01 Crowd    │ PS-02 Emergency │ PS-03 Reunification │ PS-04 Information  │
 │ PS-05 Mobility │ PS-06 Sanitation│ PS-07 Waste         │ PS-08 Water        │
 │ PS-09 GIS      │ PS-10 ICCC      │ PS-11 Works         │ PS-12 Heritage     │
 └────────────────┼─────────────────────────────────────────────────────────────┘
                  │
 ┌────────────────▼─────────────────────────────────────────────────────────────┐
 │ Shared platform services                                                       │
 │ IAM | API gateway | secrets | notifications | object store | observability    │
 │ audit | GIS tiles | edge sync | device registry | multilingual services       │
 └───────────────────────────────────────────────────────────────────────────────┘
```

## 2.2 Product boundaries

Each product owns its API, transactional data, business logic, workflow, and operational approvals.

| Proposal | Product boundary |
|---|---|
| PS-01 JanaPravaha | Crowd density, flow, crowd alerts, officer-approved actions |
| PS-02 Abhaya | SOS, emergency incidents, dispatch, responders, escalations |
| PS-03 Kalayika | Missing/found cases, matching, verification, reunification |
| PS-04 Margadarshi | Verified fact cards, public queries, multilingual information publication |
| PS-05 Saarathi | Parking, traffic, shuttles, diversions, queue and route management |
| PS-06 Shuchi | Toilet monitoring, CSI, service tasks, cleaning and desludging dispatch |
| PS-07 Nirmala | Waste points, collection tasks, routes, proof, tonnage, cleanliness |
| PS-08 Jalanetra | River and drinking-water quality, health aggregates, advisories |
| PS-09 Sthala | Place IDs, geometry, routes, map layers, spatial governance |
| PS-10 Samanvaya | Cross-domain incident correlation, playbooks, coordination, SITREPs |
| PS-11 Karyasiddhi | Works, vendor SLAs, evidence, assets, maintenance, reconciliation |
| PS-12 Darshini | Heritage content, accessibility, streams, consented archive content |

## 2.3 Recommended technology stack

| Capability | Recommendation |
|---|---|
| Web frontend | React / Next.js with TypeScript |
| Mobile and field apps | Progressive Web Apps with offline-first sync |
| Backend services | Java Spring Boot, .NET, or NestJS. Standardize on one primary stack where practical. |
| API gateway | Kong, APISIX, or Envoy Gateway |
| Identity and access | Keycloak with OpenID Connect, OAuth 2.1, MFA, role and jurisdiction claims |
| Transactional database | PostgreSQL 16+ |
| GIS | PostGIS, GeoServer or pg_tileserv, PMTiles for offline/public maps |
| Event backbone | NATS JetStream for low-latency operational events; use Kafka only if a platform team already operates it |
| Cache / short-lived state | Redis Cluster |
| Search | OpenSearch for logs, documents, fact cards, and operational lookup |
| Analytics | ClickHouse for high-volume telemetry, historical trend analysis, and dashboards |
| Object storage | S3-compatible storage, preferably MinIO or approved sovereign object storage |
| Workflow / timers | Temporal or Camunda for SLAs, approvals, escalations, and expiry |
| Observability | OpenTelemetry, Prometheus, Grafana, Loki, Tempo, Wazuh/SIEM |
| Container platform | Kubernetes in AP State Data Centre or approved sovereign Indian cloud |
| Infrastructure delivery | Terraform, Helm, and GitOps through Argo CD or Flux |
| Device and IoT connectivity | MQTT through EMQX or equivalent, with gateway-to-core mutual TLS |
| Notifications | Provider abstraction for SMS, WhatsApp, IVR, email, PA/VMS connectors, and CAP 1.2 |

## 2.4 Standard domain deployment

```text
[Standalone Web App]
        |
[API Gateway / WAF]
        |
[Domain API]
   |       |       |
[Postgres] [Redis] [Object Storage]
        |
[Outbox table]
        |
[Event publisher]
        |
[NATS JetStream]
```

### Required implementation rules

1. **Database per domain**
   - PS-02 cannot query PS-03 tables.
   - PS-10 cannot write to PS-01, PS-05, or PS-08 databases.
   - The unified portal has no direct write access to domain databases.

2. **Transactional outbox pattern**
   - A domain action and its outgoing event are saved in one database transaction.
   - A publisher reliably sends that event afterwards.
   - This prevents lost alerts if a service or network fails.

3. **Read models for the central portal**
   - The portal consumes approved events into a read-optimized database.
   - It presents operational summaries without becoming the source of truth.
   - Deep links open the relevant standalone application.

4. **Human approval remains in the owning domain**
   - PS-01 approves crowd-control actions.
   - PS-02 dispatches emergency response.
   - PS-04 publishes public information.
   - PS-08 approves water-health advisories.
   - PS-10 coordinates tasks and decisions, but cannot silently override the source system.

5. **Sensitive data stays isolated**
   - PS-02 and PS-03 need separate encrypted schemas or databases.
   - Their event streams publish only minimum required operational fields.
   - Personal details must not flow to broad ICCC screens by default.

---

# 3. Integration contract

Every published operational event should follow CloudEvents 1.0.

```json
{
  "specversion": "1.0",
  "id": "01JXYZ...",
  "type": "org.pushkaralu.crowd.alert.raised.v1",
  "source": "ps01-janapravaha",
  "subject": "alert/ALT-2027-000421",
  "time": "2027-07-20T09:42:15+05:30",
  "datacontenttype": "application/json",
  "data": {
    "eventVersion": "1.0",
    "placeId": "GP27-GOD-NA03-C12-GH04",
    "nagaraId": "NA03",
    "severity": "P1",
    "classification": "operational",
    "freshnessSeconds": 12,
    "confidence": 0.92,
    "correlationId": "INC-2027-00091",
    "status": "open",
    "summary": "Density threshold exceeded near ghat approach",
    "actionUrl": "https://crowd.pushkaralu.gov.in/alerts/ALT-2027-000421"
  }
}
```

## Mandatory event fields

| Field | Purpose |
|---|---|
| `id` | Globally unique event identifier |
| `type` | Versioned event type |
| `source` | Owning domain system |
| `time` | Event generation timestamp in IST or UTC with offset |
| `placeId` | PS-09 governed location reference |
| `classification` | `public`, `aggregate`, `operational`, `personal`, or `restricted` |
| `severity` | P1 through P4 |
| `confidence` | Data quality or model confidence |
| `freshnessSeconds` | Age of source data |
| `correlationId` | Links related events and incidents |
| `schemaVersion` | Enables safe evolution |
| `actionUrl` | Deep link to the owning standalone product |

Use a schema registry, compatibility tests, idempotency keys, dead-letter streams, event replay controls, and topic-level authorization. Do not permit personal events onto general-purpose operational topics.

---

# 4. Database structure

## 4.1 Shared platform database

The shared platform database is not a master database for every project. It holds shared governance, portal projections, event metadata, identity mappings, and integration controls.

### `platform_core`

```text
organizations
├── organization_id
├── name
├── type
├── parent_organization_id
└── status

users
├── user_id
├── keycloak_subject
├── organization_id
├── display_name
├── mobile_masked
├── status
└── created_at

roles
├── role_id
├── role_code
├── role_name
└── description

user_role_assignments
├── assignment_id
├── user_id
├── role_id
├── scope_type              -- state / district / Nagara / sector / project
├── scope_id
├── valid_from
└── valid_to

place_directory
├── place_id                -- canonical PS-09 Place ID
├── parent_place_id
├── place_type
├── name_te
├── name_en
├── operational_status
├── geometry_version
├── gis_reference_url
└── updated_at

integration_sources
├── source_id
├── product_code
├── source_name
├── owner_organization_id
├── health_endpoint
├── data_classification_max
└── active

event_registry
├── event_id
├── cloud_event_id
├── event_type
├── source_id
├── place_id
├── correlation_id
├── classification
├── severity
├── observed_at
├── received_at
├── expires_at
├── payload_pointer          -- object-store reference, not unrestricted payload
└── integrity_hash

audit_events
├── audit_id
├── actor_user_id
├── action
├── resource_type
├── resource_id
├── source_ip
├── occurred_at
├── previous_hash
└── event_hash
```

### `portal_projection`

This database feeds the unified web view.

```text
current_alerts
├── alert_id
├── source_system
├── source_alert_id
├── place_id
├── severity
├── status
├── title_te
├── title_en
├── source_timestamp
├── freshness_seconds
├── confidence
├── assigned_to
└── deep_link

current_incidents
├── incident_id
├── source_system
├── place_id
├── priority
├── status
├── commander_user_id
├── opened_at
├── last_updated_at
└── deep_link

place_operational_status
├── place_id
├── domain_code
├── status_type
├── status_value
├── severity
├── confidence
├── observed_at
├── expires_at
└── source_system

service_health_projection
├── service_code
├── component_type
├── health_state
├── latency_ms
├── last_event_at
├── edge_sync_state
├── updated_at
└── escalation_owner

kpi_snapshots
├── snapshot_id
├── domain_code
├── nagara_id
├── metric_code
├── metric_value
├── unit
├── observed_at
└── aggregation_window
```

## 4.2 GIS master database: PS-09 Sthala

`gis_master` is the authoritative source for Place IDs, geometry, routes, layers, and spatial governance.

```text
places
├── place_id
├── parent_place_id
├── place_type
├── name_te
├── name_en
├── alternate_names
├── lifecycle_state
├── geometry
├── centroid
├── access_classification      -- public / operational / restricted
├── accuracy_meters
├── survey_method
├── effective_from
├── effective_to
└── current_version

place_versions
├── place_version_id
├── place_id
├── version_number
├── geometry
├── attributes_jsonb
├── change_reason
├── approved_by
└── approved_at

facilities
├── facility_id
├── place_id
├── facility_type
├── capacity
├── accessibility_features
├── owner_organization_id
└── status

walking_network_edges
├── edge_id
├── from_place_id
├── to_place_id
├── geometry
├── distance_meters
├── estimated_walk_seconds
├── accessibility_score
├── emergency_route_flag
└── status

map_layers
├── layer_id
├── layer_name
├── access_classification
├── owner_system
├── tile_url
└── version

place_status_history
├── status_history_id
├── place_id
├── source_system
├── status_type
├── status_value
├── observed_at
├── expires_at
└── event_id
```

## 4.3 Product databases

| Product | Database | Core tables |
|---|---|---|
| PS-01 JanaPravaha | `crowd_ops` | `zones`, `zone_capacity`, `sensors`, `crowd_observations`, `flow_observations`, `density_forecasts`, `crowd_alerts`, `sop_recommendations`, `action_approvals` |
| PS-02 Abhaya | `emergency_ops` | `emergency_reports`, `report_locations`, `incidents`, `incident_merges`, `responder_units`, `unit_skills`, `unit_locations`, `dispatches`, `dispatch_acknowledgements`, `escalations`, `cap_drafts` |
| PS-03 Kalayika | `reunification_secure` | `bands`, `guardian_contacts`, `consent_records`, `missing_cases`, `found_cases`, `match_candidates`, `match_decisions`, `handover_verifications`, `child_protection_escalations`, `case_media` |
| PS-04 Margadarshi | `information_ops` | `fact_cards`, `fact_card_versions`, `translations`, `content_approvals`, `publication_channels`, `channel_publications`, `public_queries`, `intent_results`, `rumour_flags`, `withdrawals` |
| PS-05 Saarathi | `mobility_ops` | `parking_lots`, `parking_occupancy`, `lot_gate_counts`, `junctions`, `queue_observations`, `shuttle_routes`, `shuttle_vehicles`, `shuttle_positions`, `traffic_plays`, `traffic_actions`, `vms_messages` |
| PS-06 Shuchi | `sanitation_ops` | `toilet_blocks`, `cubicles`, `sensor_nodes`, `telemetry_observations`, `cleanliness_scores`, `service_overrides`, `sanitation_tasks`, `task_assignments`, `nfc_verifications`, `vehicle_routes`, `feedback_reports` |
| PS-07 Nirmala | `waste_ops` | `waste_assets`, `bin_sensor_observations`, `waste_reports`, `collection_tasks`, `collection_routes`, `proof_of_clearance`, `waste_vehicles`, `weighbridge_entries`, `waste_streams`, `cleanliness_scores` |
| PS-08 Jalanetra | `water_health_ops` | `monitoring_stations`, `water_observations`, `sensor_calibrations`, `field_tests`, `lab_samples`, `chain_of_custody`, `lab_results`, `syndrome_aggregates`, `water_risk_nowcasts`, `health_advisories` |
| PS-09 Sthala | `gis_master` | `places`, `place_versions`, `facilities`, `walking_network_edges`, `map_layers`, `place_status_history`, `survey_jobs`, `qa_checks` |
| PS-10 Samanvaya | `iccc_ops` | `normalized_events`, `alerts`, `alert_correlations`, `incidents`, `playbooks`, `incident_tasks`, `task_acknowledgements`, `approvals`, `situation_reports`, `shift_handovers`, `feed_health` |
| PS-11 Karyasiddhi | `works_assets_ops` | `works`, `milestones`, `progress_updates`, `evidence_items`, `quality_issues`, `contracts`, `sla_clauses`, `sla_breaches`, `assets`, `asset_movements`, `maintenance_records`, `vendor_tickets` |
| PS-12 Darshini | `heritage_experience` | `heritage_content`, `content_versions`, `translations`, `accessibility_renditions`, `heritage_trails`, `trail_stops`, `stream_events`, `stream_health`, `archive_contributions`, `archive_consents`, `moderation_decisions` |

## 4.4 High-sensitivity data separation

### PS-02 Abhaya

```text
emergency_reports
├── report_id
├── intake_channel
├── reported_at
├── place_id
├── location_accuracy_meters
├── incident_type
├── priority
├── status
└── incident_id

reporter_pii                    -- separate encrypted table/schema
├── report_id
├── phone_encrypted
├── phone_hash
├── voice_note_object_key
├── consent_state
├── retention_until
└── access_reason_required

incidents
├── incident_id
├── place_id
├── incident_type
├── priority
├── status
├── commander_id
├── opened_at
├── closed_at
└── classification

dispatches
├── dispatch_id
├── incident_id
├── responder_unit_id
├── recommended_at
├── assigned_at
├── acknowledged_at
├── arrived_at
├── completed_at
└── outcome
```

### PS-03 Kalayika

```text
cases
├── case_id
├── case_type                  -- missing / found / reunification
├── risk_level
├── place_id
├── reported_at
├── status
├── assigned_kendra_id
└── child_protection_flag

person_descriptors             -- encrypted and access-scoped
├── descriptor_id
├── case_id
├── age_band
├── language
├── clothing_description
├── physical_description
├── medical_or_support_notes
└── retention_until

band_registry
├── band_id
├── band_code_hash
├── guardian_contact_reference
├── consent_id
├── issued_at
├── status
└── invalidated_at

match_candidates
├── candidate_id
├── missing_case_id
├── found_case_id
├── match_score
├── explanation_jsonb
├── reviewed_by
├── decision
└── decided_at

handover_records
├── handover_id
├── case_id
├── verification_method
├── first_verifier_id
├── second_verifier_id
├── completed_at
└── evidence_object_key
```

No facial-recognition templates, no individual tracking, and no broad replication of these data sets to the ICCC portal.

## 4.5 Time-series telemetry model

Use PostgreSQL with TimescaleDB or ClickHouse for high-rate telemetry. Keep current operational state in PostgreSQL or Redis, and historical analytical data in ClickHouse.

```text
telemetry_measurements
├── measurement_id
├── source_system
├── device_id
├── place_id
├── metric_code
├── metric_value
├── unit
├── quality_flag
├── observed_at
├── received_at
└── metadata_jsonb
```

Partition by `observed_at` and source system.

Example metric codes:

```text
crowd_density_per_sqm
gate_inflow_per_minute
parking_occupancy_percent
shuttle_headway_seconds
toilet_water_level_percent
waste_bin_fill_percent
water_turbidity_ntu
water_chlorine_mg_l
river_ph
device_battery_percent
```

---

# 5. Data flow between standalone systems

```text
PS-01 Crowd ───────┐
PS-02 Emergency ───┤
PS-03 Reunification┤
PS-04 Information ─┤
PS-05 Mobility ────┤
PS-06 Sanitation ──┼──> Event backbone ──> PS-10 ICCC + Portal projections
PS-07 Waste ───────┤
PS-08 Water ───────┤
PS-09 GIS ─────────┤
PS-11 Works ───────┤
PS-12 Heritage ────┘
```

Examples:

- PS-01 publishes crowd density and congestion alerts.
- PS-05 consumes crowd alerts to adjust traffic and shuttle plans.
- PS-08 publishes approved bathing-water advisories.
- PS-04 consumes approved advisory events and publishes public content.
- PS-10 correlates cross-domain operational events into command tasks.
- The portal shows the current state and deep-links users to the responsible standalone system.

---

# 6. Scalability and resilience

## Capacity approach

| Workload | Design approach |
|---|---|
| Public information queries | Horizontally scalable API, CDN, Redis cache, signed content snapshots |
| Telemetry and device data | MQTT ingestion, stream processing, ClickHouse or time-series partitions |
| Operations transactions | PostgreSQL primary-replica, transactional outbox, idempotent APIs |
| Maps and tiles | PMTiles/vector-tile cache, CDN or Nagara edge cache |
| Streaming | Separate CDN/media stack. Do not place video traffic on the operational event backbone. |
| Alerts and incident tasks | Priority NATS streams, durable consumers, escalation workflows |
| Field operation during outage | Offline PWAs, local Nagara queues, store-and-forward synchronization |
| Sensitive records | Separate encrypted databases, strict access scopes, minimal event projection |

## Minimum availability targets

| Capability | Target |
|---|---:|
| PS-09 GIS, PS-10 ICCC, core IAM | 99.9% |
| Other core operational services | 99.5% |
| P1 alert source-to-console | Under 10 seconds |
| Approved advisory to channels | Under 60 seconds |
| Operations portal page load | Under 3 seconds on control-room network |
| Edge reconnection | Automatic replay, deduplication, and conflict logging |
| RPO | 15 minutes or better for operational systems |
| RTO | 4 hours or better, with local edge fallback for critical functions |

---

# 7. Security, privacy, and governance

1. Use RMC-owned Keycloak realms, encryption keys, audit logs, container registries, infrastructure accounts, and source repositories.
2. Require MFA for staff, privileged actions, and public-message approval.
3. Apply role, organization, Nagara, sector, jurisdiction, purpose, and data-class scopes together.
4. Use TLS 1.3, encryption at rest, mutual TLS for device and service access, and signed events where appropriate.
5. Preserve immutable audit trails for decisions, approvals, evidence, data access, and administrative changes.
6. Store media, evidence, and documents in encrypted object storage with retention and legal-hold policies by data class.
7. Enforce a separate path for `personal` and `restricted` events. Default portal views should consume `aggregate` and `operational` events only.
8. Apply retention rules by domain. Works evidence, emergency records, consented archive media, and short-lived public reports cannot share one retention policy.
9. Do not deploy facial recognition, person tracking, plate recognition, or surveillance in toilets or bathing areas.
10. Treat ML predictions as decision support. Display source, data quality, freshness, uncertainty, recommendation, and human approval status.

---

# 8. Delivery sequence

1. **Foundation first**
   - PS-09 Place IDs, GIS base layers, route networks, and offline maps.
   - IAM, API gateway, event standards, schema registry, observability, and audit service.
   - Shared approval, CAP, notification, and device-identity standards.

2. **Build standalone operational products**
   - Prioritize PS-01, PS-02, PS-04, PS-05, PS-06, PS-08, and PS-10 because they have direct public-safety responsibilities.
   - Keep every domain independently testable and deployable.

3. **Create the unified portal**
   - Start with read-only status, map layers, service health, and alert inbox.
   - Add approved cross-domain incident coordination after domain integrations are stable.

4. **Add field resilience**
   - Nagara edge nodes, offline PWA workflows, local content snapshots, radio/SMS fallback, UPS, and delayed synchronization.

5. **Run integrated drills**
   - Crowd surge combined with an emergency incident.
   - Water advisory with ghat closure and public messaging.
   - Missing child workflow with Kendra handover.
   - Parking closure and shuttle diversion.
   - Network outage and edge reconnection.
   - Expired or stale information and public-message rollback.

This approach keeps every proposal a genuine standalone product while giving authorized operations users a secure, scalable, single web view.
