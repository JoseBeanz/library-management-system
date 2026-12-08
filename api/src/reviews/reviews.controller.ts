import { Controller, Get, Post, Param, Body, Req, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('books/:bookId/reviews')
export class ReviewsController {
  constructor(private service: ReviewsService) {}

  @Get()
  findAll(@Param('bookId', ParseIntPipe) bookId: number) { 
    return this.service.findAllForBook(bookId); 
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Param('bookId', ParseIntPipe) bookId: number, 
    @Body() dto: { rating: number; comment: string }, 
    @Req() req: any
  ) {
    return this.service.create(req.user.userId, bookId, dto);
  }
}