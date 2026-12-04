import { Controller, Get, Post, Body } from '@nestjs/common';
import { GenresService } from './genres.service';
@Controller('genres')
export class GenresController {
  constructor(private service: GenresService) {}
  @Get() findAll() {
    return this.service.findAll();
  }
  @Post() create(@Body() dto: any) {
    return this.service.create(dto);
  }
}
