import { Module } from '@nestjs/common';
import { SpacesController } from './spaces.controller';
import { PrismaService } from '../prisma/prisma.service';
@Module({ controllers: [SpacesController], providers: [PrismaService] })
export class SpacesModule {}
