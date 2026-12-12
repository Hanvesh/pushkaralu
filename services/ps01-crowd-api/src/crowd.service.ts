import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { createHash, randomUUID } from 'crypto';
import type { ActorContext, ApprovalCommand, OperationalCloudEvent } from '@pushkaralu/contracts';
import { recommendCrowdAction } from '@pushkaralu/decision-support';
import { PrismaService } from './prisma.service';

@Injectable()
export class CrowdService {
  constructor(private readonly prisma: PrismaService) {}

  async zoneDecisionSupport(zoneId: string, actor: ActorContext) {
    const zone = await this.prisma.zone.findUnique({ where: { id: zoneId }, include: { observations: { orderBy: { observedAt: 'desc' }, take: 1 } } });
    if (!zone) throw new NotFoundException('Crowd zone was not found.');
    this.assertJurisdiction(actor, zone.jurisdictionCode);
    const observation = zone.observations[0];
    if (!observation) throw new NotFoundException('No current aggregate observation is available.');
    return recommendCrowdAction({ zoneId, observedAt: observation.observedAt, densityPerSqm: observation.densityPerSqm, inflowPerMinute: observation.inflowPerMinute, outflowPerMinute: observation.outflowPerMinute, usableAreaSqm: zone.usableAreaSqm, confidence: observation.confidence, freshnessSeconds: observation.freshnessSeconds });
  }

  async approveAction(zoneId: string, action: 'metering' | 'diversion' | 'holding-area-release', command: ApprovalCommand, actor: ActorContext) {
    if (!['metering', 'diversion', 'holding-area-release'].includes(action)) throw new BadRequestException('Unsupported crowd action.');
    if (!actor.roles.some((role) => ['crowd-sector-officer', 'crowd-commander'].includes(role))) throw new ForbiddenException('A crowd sector officer or commander role is required.');
    if (!actor.mfaAuthenticated) throw new ForbiddenException('Step-up MFA is required for crowd-control approval.');
    const zone = await this.prisma.zone.findUnique({ where: { id: zoneId } });
    if (!zone) throw new NotFoundException('Crowd zone was not found.');
    this.assertJurisdiction(actor, zone.jurisdictionCode);
    if (zone.version !== command.expectedVersion) throw new ConflictException('The zone changed. Refresh evidence before approving.');

    const latestApproval = await this.prisma.crowdActionApproval.findFirst({ where: { zoneId }, orderBy: { approvedAt: 'desc' } });
    const approvalId = randomUUID();
    const approvedAt = new Date();
    const hashInput = [latestApproval?.eventHash ?? '', approvalId, zoneId, action, actor.subject, command.reason, approvedAt.toISOString()].join('|');
    const eventHash = createHash('sha256').update(hashInput).digest('hex');
    const event: OperationalCloudEvent<Record<string, unknown> & { eventVersion: '1.0'; schemaVersion: '1.0'; placeId: string; classification: 'operational'; severity: 'P2'; confidence: number; freshnessSeconds: number; status: string; summary: string; actionUrl: string }> = {
      specversion: '1.0', id: randomUUID(), type: 'org.pushkaralu.crowd.action.approved.v1', source: 'ps01-janapravaha', subject: `zone/${zoneId}`, time: approvedAt.toISOString(), datacontenttype: 'application/json',
      data: { eventVersion: '1.0', schemaVersion: '1.0', placeId: zone.placeId, classification: 'operational', severity: 'P2', confidence: 1, freshnessSeconds: 0, status: 'approved', summary: `${action} approved for ${zone.nameEn}`, actionUrl: `/zones/${zoneId}`, correlationId: command.idempotencyKey, approvalId, action }
    };
    await this.prisma.$transaction([
      this.prisma.crowdActionApproval.create({ data: { id: approvalId, zoneId, action, reason: command.reason, actorSubject: actor.subject, actorRoles: actor.roles, expectedVersion: zone.version, approvedAt, previousHash: latestApproval?.eventHash, eventHash } }),
      this.prisma.zone.update({ where: { id: zoneId }, data: { version: { increment: 1 } } }),
      this.prisma.outboxEvent.create({ data: { aggregateType: 'crowd-zone', aggregateId: zoneId, eventType: event.type, payload: JSON.parse(JSON.stringify(event)) } })
    ]);
    return { approvalId, status: 'approved', approvedAt, eventHash };
  }

  private assertJurisdiction(actor: ActorContext, jurisdictionCode: string) {
    if (!actor.nagaraIds.includes(jurisdictionCode) && !actor.roles.includes('crowd-commander')) throw new ForbiddenException('This zone is outside the assigned jurisdiction.');
  }
}
