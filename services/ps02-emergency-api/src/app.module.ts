import { Module } from '@nestjs/common';
import { EmergencyController } from './emergency.controller';
import { EmergencyService, PrismaService } from './emergency.service';
@Module({ controllers: [EmergencyController], providers: [EmergencyService, PrismaService] }) export class AppModule {}
