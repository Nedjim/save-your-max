import { Type } from 'class-transformer';
import { IsArray, IsDate, IsOptional, ValidateNested } from 'class-validator';
import { SetDto } from './performance-set.dto';

export class PerformanceDto {
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  date?: Date;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SetDto)
  sets: SetDto[];
}
