# Phase 1 — Shared Platform Foundation

## Goal
Create the secure local integration path shared by all products.

## Tasks
- [x] Start PostgreSQL/PostGIS, NATS, Redis, Keycloak, and Mailpit locally.
- [x] Import local Keycloak realm and fictional users.
- [x] Provision operational and dead-letter JetStream streams.
- [x] Define shared CloudEvent and approval contracts.
- [x] Create PS-01, PS-02, PS-09, and portal projection databases.
- [x] Seed PS-09 Place IDs and fictional PS-01/PS-02 records.
- [x] Implement outbox publishers for PS-01 and PS-02.
- [x] Implement durable portal projection consumer with health and DLQ handling.
- [x] Verify PS-01 and PS-02 event-to-projection flows.
- [ ] Containerize/supervise the projection worker.
- [ ] Add actual automated contract and integration tests.

## Evidence
See `PHASE_1_COMPLETION_REPORT.md`.
