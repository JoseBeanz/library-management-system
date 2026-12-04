import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Controller('spaces')
export class SpacesController {
  constructor(private prisma: PrismaService) {}
  @Get() findAll() {
    return this.prisma.space.findMany();
  }
}
