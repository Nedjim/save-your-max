import { IsOptional, IsString, MaxLength } from 'class-validator';
import { CursorPaginationDto } from '../../../common/dto/cursor-pagination.dto';

export class FindExercisesDto extends CursorPaginationDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;
}
