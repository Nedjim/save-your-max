import { OmitType, PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { PerformanceDto } from './performance.dto';
import { UpdateSetDto } from './update-performance-set.dto';

export class UpdatePerformanceDto extends PartialType(
  OmitType(PerformanceDto, ['sets'] as const),
) {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateSetDto)
  sets?: UpdateSetDto[];
}
