import { IsInt, IsDateString, IsString, Matches, Min } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @Min(1)
  spaceId: number;

  // ISO date string, e.g. "2026-02-14"
  @IsDateString()
  date: string;

  // 24-hour "HH:MM" — the regex rejects "9:00" or "09:00 AM"
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'startTime must be HH:MM (24-hour)',
  })
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'endTime must be HH:MM (24-hour)',
  })
  endTime: string;
}
