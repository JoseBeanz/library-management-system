import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { calculateFine } from './fine-calculator';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

const LOAN_PERIOD_DAYS = 14;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // ---------- Patron-facing ----------

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) throw new NotFoundException(`Book ${dto.bookId} not found`);
    if (book.availableCopies < 1) {
      throw new BadRequestException('No copies available for this book');
    }

    // Snapshot title/author so history survives catalog edits
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        status: BorrowStatus.REQUESTED,
      },
      include: { book: true },
    });
  }

  findAllForUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestDate: 'desc' },
      include: { book: true },
    });
  }

  // ---------- Librarian-facing ----------

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestDate: 'desc' },
      include: {
        book: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
  }

  async findOne(id: number) {
    const req = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: { book: true, user: true },
    });
    if (!req) throw new NotFoundException(`Borrow request ${id} not found`);
    return req;
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const req = await this.findOne(id);
    const next = dto.status;

    // Guard: you can only cancel a request that hasn't been borrowed yet
    if (
      next === BorrowStatus.CANCELLED &&
      req.status === BorrowStatus.BORROWED
    ) {
      throw new BadRequestException('Cannot cancel a request already borrowed');
    }

    const data: any = { status: next };

    // Approving: set the due date and hand the book out
    if (next === BorrowStatus.APPROVED && !req.dueDate) {
      const due = new Date();
      due.setDate(due.getDate() + LOAN_PERIOD_DAYS);
      data.dueDate = due;
    }

    if (next === BorrowStatus.BORROWED) {
      // decrement available copies atomically
      const book = await this.prisma.book.findUnique({
        where: { id: req.bookId },
      });
      if (!book || book.availableCopies < 1) {
        throw new BadRequestException('No copies available to hand out');
      }
      await this.prisma.book.update({
        where: { id: req.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    }

    // Returning: recompute the fine from the STORED dueDate, never the client's
    if (next === BorrowStatus.RETURNED) {
      if (!req.dueDate) {
        throw new BadRequestException(
          'Cannot return a request with no due date',
        );
      }
      const returnedAt = dto.returnDate ? new Date(dto.returnDate) : new Date();
      data.returnDate = returnedAt;
      data.fineAmount = calculateFine(req.dueDate, returnedAt);
      data.status =
        data.fineAmount > 0 ? BorrowStatus.OVERDUE : BorrowStatus.RETURNED;

      // hand the copy back
      await this.prisma.book.update({
        where: { id: req.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: { book: true, user: true },
    });
  }
}
