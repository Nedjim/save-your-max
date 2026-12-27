import { PRCalculation } from '@prisma/client';
import { Transform } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  EXERCISE_SORT_VALUES,
  type ExerciseSortValue,
} from 'src/modules/exercises/types';
import { CursorPaginationDto } from '../../../common/dto/cursor-pagination.dto';

export class FindExercisesDto extends CursorPaginationDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsIn(EXERCISE_SORT_VALUES)
  sortBy?: ExerciseSortValue;

  @IsOptional()
  @Transform(({ value }) => (Array.isArray(value) ? value : [value]))
  @IsArray()
  @IsEnum(PRCalculation, { each: true })
  metrics?: PRCalculation[];
}
