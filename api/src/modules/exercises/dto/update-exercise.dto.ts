import { PartialType } from '@nestjs/mapped-types';
import { CreateExercisesDto } from './create-exercise.dto';

export class UpdateExerciseDto extends PartialType(CreateExercisesDto) {}
