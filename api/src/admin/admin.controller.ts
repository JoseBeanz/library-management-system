import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from '../borrow-requests/borrow-requests.service';
import { BookingsService } from '../bookings/bookings.service';
import { UpdateBorrowRequestDto } from '../borrow-requests/dto/update-borrow-request.dto';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('LIBRARIAN')
export class AdminController {
  constructor(
    private borrowRequests: BorrowRequestsService,
    private bookings: BookingsService,
  ) {}

  @Get('borrow-requests')
  listRequests() {
    return this.borrowRequests.findAll();
  }

  @Patch('borrow-requests/:id')
  updateRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.borrowRequests.updateStatus(id, dto);
  }

  @Get('bookings')
  listBookings() {
    return this.bookings.findAll();
  }
}
