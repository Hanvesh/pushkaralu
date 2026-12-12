import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { ActorContext } from '@pushkaralu/contracts';

/** Validates a Keycloak-issued bearer token. APIs enforce this independently of portal login. */
@Injectable()
export class KeycloakJwtGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{ headers: Record<string, string | undefined>; actor?: ActorContext }>();
    const token = request.headers.authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
    const issuer = process.env.KEYCLOAK_ISSUER;
    const audience = process.env.KEYCLOAK_AUDIENCE ?? 'ps01-crowd-api';
    if (!token || !issuer) throw new UnauthorizedException('A Keycloak bearer token is required.');
    try {
      const jwks = createRemoteJWKSet(new URL(`${issuer}/protocol/openid-connect/certs`));
      const { payload } = await jwtVerify(token, jwks, { issuer, audience });
      const claims = payload as Record<string, unknown>;
      const realmRoles = ((claims.realm_access as { roles?: unknown[] } | undefined)?.roles ?? []).filter((r): r is string => typeof r === 'string');
      const contextClaim = (claims.pushkaralu_context ?? {}) as Record<string, unknown>;
      request.actor = {
        subject: String(payload.sub), roles: realmRoles,
        organisationId: String(contextClaim.organisationId ?? ''),
        nagaraIds: Array.isArray(contextClaim.nagaraIds) ? contextClaim.nagaraIds.map(String) : [],
        sectorIds: Array.isArray(contextClaim.sectorIds) ? contextClaim.sectorIds.map(String) : [],
        mfaAuthenticated: (claims.acr === '2') || (claims.amr as unknown[] | undefined)?.includes('mfa') === true
      };
      return true;
    } catch { throw new UnauthorizedException('Bearer token is invalid, expired, or issued for another service.'); }
  }
}
