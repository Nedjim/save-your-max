import {
  ArrayUnique,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { PRCalculation } from '@prisma/client';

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
  @IsEnum(PRCalculation, { each: true })
  prCalculations?: PRCalculation[];
}
