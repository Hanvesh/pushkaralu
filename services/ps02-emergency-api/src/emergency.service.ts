import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from './generated/prisma';
import { createHash, randomUUID } from 'crypto';

@Injectable() export class PrismaService extends PrismaClient { async onModuleInit() { await this.$connect(); } }
@Injectable()
export class EmergencyService {
  constructor(private readonly prisma: PrismaService) {}
  async dispatch(incidentId: string, responderUnitId: string, reason: string, expectedVersion: number, actor: { subject: string; roles: string[]; nagaraIds: string[]; mfaAuthenticated: boolean }) {
    if (!actor.roles.includes('emergency-dispatcher') || !actor.mfaAuthenticated) throw new ForbiddenException('An MFA-authenticated emergency dispatcher is required.');
    const incident = await this.prisma.incident.findUnique({ where: { id: incidentId } });
    if (!incident) throw new NotFoundException('Incident was not found.');
    if (!actor.nagaraIds.includes(incident.jurisdictionCode)) throw new ForbiddenException('Incident is outside dispatcher jurisdiction.');
    if (incident.version !== expectedVersion) throw new ConflictException('Incident changed. Refresh before dispatching.');
    const unit = await this.prisma.responderUnit.findUnique({ where: { id: responderUnitId } });
    if (!unit || unit.status !== 'available' || unit.jurisdictionCode !== incident.jurisdictionCode) throw new ConflictException('Responder unit is not available in the incident jurisdiction.');
    const dispatchedAt = new Date(); const eventId = randomUUID();
    const payload = { specversion: '1.0', id: eventId, type: 'org.pushkaralu.emergency.dispatch.assigned.v1', source: 'ps02-abhaya', subject: `incident/${incidentId}`, time: dispatchedAt.toISOString(), datacontenttype: 'application/json', data: { eventVersion: '1.0', schemaVersion: '1.0', placeId: incident.placeId, classification: 'operational', severity: incident.priority, confidence: 1, freshnessSeconds: 0, status: 'assigned', summary: 'Responder unit assigned by dispatcher', actionUrl: `/incidents/${incidentId}` } };
    await this.prisma.$transaction([this.prisma.dispatch.create({ data: { incidentId, responderUnitId, assignedBy: actor.subject } }), this.prisma.responderUnit.update({ where: { id: responderUnitId }, data: { status: 'assigned' } }), this.prisma.incident.update({ where: { id: incidentId }, data: { version: { increment: 1 } } }), this.prisma.outboxEvent.create({ data: { aggregateType: 'incident', aggregateId: incidentId, eventType: payload.type, payload } })]);
    return { dispatchId: eventId, assignedAt: dispatchedAt, auditHash: createHash('sha256').update(`${eventId}|${actor.subject}|${reason}`).digest('hex') };
  }
}
