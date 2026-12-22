import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsInt,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';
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

  @IsOptional()
  @Transform(({ value }) =>
    value === null || value === undefined ? value : Number(value),
  )
  @IsInt()
  @Min(0)
  restBetweenSets?: number | null;
}
