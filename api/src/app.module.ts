import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module'; // Must be here
import { GenresModule } from './genres/genres.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';
// import { ReviewsModule } from './reviews/reviews.module'; // If you built this

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    BooksModule,
    GenresModule,
    BorrowRequestsModule,
    BookingsModule,
    // ReviewsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}