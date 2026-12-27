import { IsIn, IsOptional } from 'class-validator';
import { CursorPaginationDto } from 'src/common/dto/cursor-pagination.dto';
import type { PerformanceSortValue } from '../types';
import { PERFORMANCE_SORT_VALUES } from '../types';

export class FindPerformancesDto extends CursorPaginationDto {
  @IsOptional()
  @IsIn(PERFORMANCE_SORT_VALUES)
  sortBy?: PerformanceSortValue;
}
