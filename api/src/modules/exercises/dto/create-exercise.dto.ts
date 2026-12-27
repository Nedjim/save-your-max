import {
  ArrayUnique,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { Metric } from '@prisma/client';

export class CreateExercisesDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, {
    message: 'The title is too long',
  })
  title: string;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsEnum(Metric, { each: true })
  metrics?: Metric[];
}
