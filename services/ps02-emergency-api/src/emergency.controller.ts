import { Body, CanActivate, Controller, ExecutionContext, Injectable, Param, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { EmergencyService } from './emergency.service';

@Injectable()
class KeycloakGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{ headers: Record<string, string | undefined>; actor?: { subject: string; roles: string[]; nagaraIds: string[]; mfaAuthenticated: boolean } }>();
    const token = request.headers.authorization?.match(/^Bearer\s+(.+)$/i)?.[1]; const issuer = process.env.KEYCLOAK_ISSUER;
    if (!token || !issuer) throw new UnauthorizedException('A Keycloak bearer token is required.');
    try { const { payload } = await jwtVerify(token, createRemoteJWKSet(new URL(`${issuer}/protocol/openid-connect/certs`)), { issuer, audience: process.env.KEYCLOAK_AUDIENCE ?? 'ps02-emergency-api' }); const p = payload as Record<string, unknown>; const contextClaim = (p.pushkaralu_context ?? {}) as Record<string, unknown>; request.actor = { subject: String(payload.sub), roles: ((p.realm_access as { roles?: string[] } | undefined)?.roles ?? []), nagaraIds: Array.isArray(contextClaim.nagaraIds) ? contextClaim.nagaraIds.map(String) : [], mfaAuthenticated: p.acr === '2' || (p.amr as unknown[] | undefined)?.includes('mfa') === true }; return true; } catch { throw new UnauthorizedException('Invalid or expired Keycloak token.'); }
  }
}
class DispatchDto { @IsString() @IsNotEmpty() responderUnitId!: string; @IsString() @IsNotEmpty() reason!: string; @IsInt() @Min(1) expectedVersion!: number; }
@Controller('incidents') @UseGuards(KeycloakGuard)
export class EmergencyController { constructor(private readonly emergency: EmergencyService) {} @Post(':incidentId/dispatches') dispatch(@Param('incidentId') incidentId: string, @Body() body: DispatchDto, @Req() request: { actor: { subject: string; roles: string[]; nagaraIds: string[]; mfaAuthenticated: boolean } }) { return this.emergency.dispatch(incidentId, body.responderUnitId, body.reason, body.expectedVersion, request.actor); } }
