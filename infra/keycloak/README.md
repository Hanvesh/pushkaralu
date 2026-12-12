# Keycloak identity design

Keycloak is the staff identity provider and policy enforcement point. The Next.js portal must never accept or store a government password.

## Realm and clients

Create a dedicated `pushkaralu-2027` realm in an RMC-owned Keycloak instance.

| Client | Type | Purpose |
|---|---|---|
| `pushkaralu-portal` | Confidential OIDC client with PKCE | Samanvaya browser sign-in |
| `ps01-crowd-api` | Bearer-only/resource-server audience | JanaPravaha API authorization |
| `ps02-emergency-api` | Bearer-only/resource-server audience | Abhaya API authorization |
| One client per remaining API | Bearer-only/resource-server audience | Independently enforce product boundary |

Use exact HTTPS redirect URIs. Disable wildcard redirects, direct access grants, and implicit flow. Use a separate service account client for each machine integration, limited to the exact NATS/topic/API permissions needed.

## Login and MFA

1. Federate RMC/government users through the approved identity source, or provision named staff accounts under RMC control.
2. Require a password plus TOTP/WebAuthn for all staff accounts.
3. Require a fresh MFA authentication context (`acr=2` or `amr` containing `mfa`) for dispatch, crowd control, public publication, GIS restricted-layer access, vendor SLA action, and administration.
4. Set short access-token lifetime, refresh-token rotation, session idle timeout, and forced logout on disabled account or role removal.
5. Do not use SMS OTP as the sole factor for privileged operations.

## Roles and claims

Realm roles are product-specific, for example:

```text
portal-iccc-commander
crowd-sector-officer
crowd-commander
emergency-dispatcher
information-author
information-approver
gis-steward
```

Add a signed protocol mapper named `pushkaralu_context` with the minimum required structured claims:

```json
{
  "organisationId": "rmc",
  "nagaraIds": ["NA03"],
  "sectorIds": ["NA03-S04"]
}
```

Do not place caller numbers, case descriptors, health information, photographs, or unrestricted personal data in access tokens.

## API enforcement

Each API validates signature, issuer, audience, expiry, and claims using the realm JWKS. The PS-01 implementation in `services/ps01-crowd-api/src/keycloak-jwt.guard.ts` is the reference pattern. APIs must also check the relevant role, jurisdiction, resource state/version, MFA context, and purpose before a state-changing request.

All role assignment, impersonation, break-glass access, and realm-administration actions must be logged to the RMC audit/SIEM pipeline.
