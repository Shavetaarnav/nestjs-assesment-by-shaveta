import { IsArray, IsString, MaxLength, ArrayNotEmpty, IsOptional } from 'class-validator';
import { Type } from "class-transformer";

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsArray()
  @ArrayNotEmpty()
  roles!: string[];

  @IsArray()
  @ArrayNotEmpty()
  groups!: string[];
}

export class UpdateUserDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  roles?: string[];

  @IsOptional()
  groups?: string[];
}
