import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsUUID } from 'class-validator';
import { SetDto } from './performance-set.dto';

export class UpdateSetDto extends PartialType(SetDto) {
  @IsOptional()
  @IsUUID()
  id?: string;
}
