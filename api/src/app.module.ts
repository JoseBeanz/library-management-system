import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { SpacesModule } from './spaces/spaces.module';
import { BookingsModule } from './bookings/bookings.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    BooksModule,
    GenresModule,
    BorrowRequestsModule,
    SpacesModule,
    BookingsModule,
    ReviewsModule,
  ],
})
export class AppModule {}

import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [
    // ... other modules ...
    ReviewsModule,
  ],
})
export class AppModule {}
