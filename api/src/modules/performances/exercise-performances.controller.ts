import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CursorPaginationDto } from 'src/common/dto/cursor-pagination.dto';
import { PerformanceDto } from './dto/performance.dto';
import { PerformancesService } from './performances.service';

@Controller('exercises/:exerciseId/performances')
export class ExercisePerformanceController {
  constructor(private readonly performancesService: PerformancesService) {}

  @Post()
  create(
    @Param('exerciseId') exerciseId: string,
    @Body() data: PerformanceDto,
  ) {
    return this.performancesService.createPerformance(exerciseId, {
      ...data,
    });
  }

  @Get()
  findAll(
    @Param('exerciseId') exerciseId: string,
    @Query() pagination: CursorPaginationDto,
  ) {
    return this.performancesService.findAll(exerciseId, pagination);
  }

  @Get(':performanceId')
  findOne(
    @Param('exerciseId') exerciseId: string,
    @Param('performanceId') performanceId: string,
  ) {
    return this.performancesService.findOne(exerciseId, performanceId);
  }
}
