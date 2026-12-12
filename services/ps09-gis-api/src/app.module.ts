import { Module } from '@nestjs/common'; import { PlacesController } from './places.controller'; import { PlacesService, PrismaService } from './places.service';
@Module({controllers:[PlacesController],providers:[PlacesService,PrismaService]}) export class AppModule {}
