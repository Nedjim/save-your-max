import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SupabaseAuthGuard } from '../auth/jwt-auth.guard';
import { ProfileGuard } from '../auth/profile.guard';
import { CreateExercisesDto } from './dto/create-exercise.dto';
import { CursorPaginationDto } from './dto/cursor-paginatin.dto';
import { ExercisesService } from './exercises.service';

@Controller('exercises')
@UseGuards(SupabaseAuthGuard, ProfileGuard)
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateExercisesDto) {
    return this.exercisesService.create(req.profile.id, dto);
  }

  @Get(':id')
  async findOne(@Req() req, @Param('id') id: string) {
    return this.exercisesService.findOne(req.profile.id, id);
  }

  @Delete(':id')
  async delete(@Req() req, @Param('id') id: string) {
    return this.exercisesService.delete(req.profile.id, id);
  }

  @Get()
  findAll(@Req() req, @Query() cursorPagination: CursorPaginationDto) {
    return this.exercisesService.findAll(req.profile.id, cursorPagination);
  }
}
