import { IsEnum, IsOptional, IsDateString } from 'class-validator';
import { BorrowStatus } from '@prisma/client';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  // Optional: the librarian may pass the return date; if omitted,
  // the service uses "now" when marking RETURNED.
  @IsOptional()
  @IsDateString()
  returnDate?: string;
}
