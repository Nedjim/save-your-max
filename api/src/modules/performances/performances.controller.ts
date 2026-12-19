import {
  Body,
  Controller,
  Delete,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { SetDto } from './dto/performance-set.dto';
import { UpdatePerformanceDto } from './dto/update-performance.dto';
import { PerformancesService } from './performances.service';

@Controller('performances')
export class PerformancesController {
  constructor(private readonly performancesService: PerformancesService) {}

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePerformanceDto,
  ) {
    return this.performancesService.updatePerformance(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.performancesService.deletePerformance(id);
  }

  @Post(':id/sets')
  createSet(@Param('id', ParseUUIDPipe) id: string, @Body() dto: SetDto) {
    return this.performancesService.createSet(id, dto);
  }

  @Delete(':id/sets/:setId')
  deleteSet(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('setId', ParseUUIDPipe) setId: string,
  ) {
    return this.performancesService.deleteSet(id, setId);
  }
}
