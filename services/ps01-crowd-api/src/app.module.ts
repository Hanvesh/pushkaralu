import { Module } from '@nestjs/common';
import { CrowdController } from './crowd.controller';
import { CrowdService } from './crowd.service';
import { PrismaService } from './prisma.service';
import { KeycloakJwtGuard } from './keycloak-jwt.guard';

@Module({ controllers: [CrowdController], providers: [CrowdService, PrismaService, KeycloakJwtGuard] })
export class AppModule {}
