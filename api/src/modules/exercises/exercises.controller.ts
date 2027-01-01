import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SupabaseAuthGuard } from '../auth/jwt-auth.guard';
import { ProfileGuard } from '../auth/profile.guard';
import { CreateExercisesDto } from './dto/create-exercise.dto';
import { FindExercisesDto } from './dto/find-exercises.dto';
import { UpdateExerciseDto } from './dto/update-exercise.dto';
import { ExercisesService } from './exercises.service';

@Controller('exercises')
@UseGuards(SupabaseAuthGuard, ProfileGuard)
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateExercisesDto) {
    return this.exercisesService.create(req.profile.id, dto);
  }

  @Patch(':id')
  update(@Req() req, @Param('id') id: string, @Body() dto: UpdateExerciseDto) {
    return this.exercisesService.update(req.profile.id, id, dto);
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
  findAll(@Req() req, @Query() query: FindExercisesDto) {
    return this.exercisesService.findAll(req.profile.id, query);
  }
}
