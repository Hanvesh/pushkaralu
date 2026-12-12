import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsInt, IsNotEmpty, IsString, IsUUID, Min } from 'class-validator';
import type { ApprovalCommand, ActorContext } from '@pushkaralu/contracts';
import { CrowdService } from './crowd.service';
import { KeycloakJwtGuard } from './keycloak-jwt.guard';

class ApproveCrowdActionDto implements ApprovalCommand {
  @IsString() @IsNotEmpty() reason!: string;
  @IsInt() @Min(1) expectedVersion!: number;
  @IsUUID() idempotencyKey!: string;
}

@Controller('crowd-zones')
@UseGuards(KeycloakJwtGuard)
export class CrowdController {
  constructor(private readonly crowd: CrowdService) {}

  @Get(':zoneId/decision-support')
  getDecisionSupport(@Param('zoneId') zoneId: string, @Req() request: { actor: ActorContext }) {
    return this.crowd.zoneDecisionSupport(zoneId, request.actor);
  }

  @Post(':zoneId/actions/:action/approve')
  approveAction(@Param('zoneId') zoneId: string, @Param('action') action: 'metering' | 'diversion' | 'holding-area-release', @Body() command: ApproveCrowdActionDto, @Req() request: { actor: ActorContext }) {
    return this.crowd.approveAction(zoneId, action, command, request.actor);
  }
}
