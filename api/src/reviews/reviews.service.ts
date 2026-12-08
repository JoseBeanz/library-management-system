import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  findAllForBook(bookId: number) {
    return this.prisma.review.findMany({
      where: { bookId },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(userId: number, bookId: number, data: { rating: number; comment: string }) {
    const existing = await this.prisma.review.findUnique({ 
      where: { bookId_userId: { bookId, userId } } 
    });
    
    if (existing) {
      throw new ConflictException('You have already reviewed this book');
    }
    
    return this.prisma.review.create({
      data: { ...data, bookId, userId },
      include: { user: { select: { name: true } } },
    });
  }
}