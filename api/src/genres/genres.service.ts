import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}
  findAll() {
    return this.prisma.genre.findMany();
  }
  create(data: { name: string; slug: string }) {
    return this.prisma.genre.create({ data });
  }
}
