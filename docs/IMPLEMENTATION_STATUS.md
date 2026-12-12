# Implementation status and next coding sequence

## Present in the repository

| Area | Status | Notes |
|---|---|---|
| Workspace/tooling | Started | pnpm TypeScript monorepo and environment template |
| Staff sign-in | Started | Auth.js OIDC client and Keycloak MFA/claims design |
| Shared contracts | Started | Typed operational CloudEvent and approval contracts |
| AI / decision support | Started | Deterministic PS-01 aggregate forecast with unit tests; no biometric input and no autonomous action |
| PS-01 JanaPravaha | Started | Nest API, PostgreSQL schema, JWT enforcement, scoped/MFA approval, transactional outbox write |
| PS-02 Abhaya | Started | Nest API, incident/dispatch schema, dispatcher/MFA/jurisdiction checks, transactional outbox write |
| Portal | Started | Authenticated Next.js command overview; production replacement for static prototype begins here |
| PS-03 to PS-12 | Designed | Product IA and boundaries are in `PROJECT_DESIGN.md`; service scaffolds follow PS-01/PS-02 pattern |

## Next implementation increments

1. Add NATS JetStream publisher workers that consume each product outbox with idempotency and dead-letter handling.
2. Add PS-09 PostGIS Place ID and layer-governance service. All other service UI/API work must resolve locations through it.
3. Complete PS-02 intake, merge, responder availability, acknowledgement, escalation, and masked PII separation.
4. Complete PS-04 fact-card workflow before connecting any public messaging channel.
5. Implement portal BFF/projection consumer; replace fictional metrics with whitelisted event projections.
6. Build PS-05, PS-06, and PS-08 priority operational services, then PS-03, PS-07, PS-11, and PS-12.
7. Add migration, contract, authorization, accessibility, offline-sync, and drill tests to CI before deployment.

## Explicit exclusions until approved

- No public SMS, WhatsApp, IVR, CAP, PA, or VMS connector is active.
- No camera/image ingestion, facial recognition, person tracking, licence-plate recognition, or surveillance feature exists.
- No live responder dispatch or crowd-control command is connected to a production provider.
- No user, responder, caller, guardian, medical, or case personal data is seeded in this repository.
