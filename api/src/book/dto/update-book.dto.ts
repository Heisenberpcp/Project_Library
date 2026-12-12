import {
  ArrayMaxSize,
  IsArray,
  IsInt,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class UpdateBookDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(200)
  subtitle?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  author?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsUrl()
  @MaxLength(2048)
  posterUrl?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  genres?: string[];

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(5000)
  description?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  publisher?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(32)
  publishedDate?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(100000)
  pages?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  language?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MinLength(10)
  @MaxLength(17)
  isbn?: string;
}
