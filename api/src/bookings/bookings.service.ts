import {
  Injectable,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException('endTime must be after startTime');
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });
    if (!space) throw new NotFoundException(`Space ${dto.spaceId} not found`);

    // ---- The overlap check: two ranges overlap when
    //      existing.start < new.end  AND  existing.end > new.start.
    //      If either is false, there's a gap and no conflict.
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        status: BookingStatus.CONFIRMED,
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked for that time',
      );
    }

    return this.prisma.booking.create({
      data: {
        spaceId: dto.spaceId,
        userId,
        date: new Date(dto.date),
        startTime: dto.startTime,
        endTime: dto.endTime,
        status: BookingStatus.CONFIRMED,
      },
      include: { space: true },
    });
  }

  findAllForUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: [{ date: 'desc' }, { startTime: 'desc' }],
      include: { space: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      orderBy: [{ date: 'desc' }, { startTime: 'desc' }],
      include: {
        space: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
  }

  async cancel(id: number, userId: number) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundException(`Booking ${id} not found`);
    if (booking.userId !== userId) {
      throw new BadRequestException('You can only cancel your own bookings');
    }
    return this.prisma.booking.update({
      where: { id },
      data: { status: BookingStatus.CANCELLED },
    });
  }
}