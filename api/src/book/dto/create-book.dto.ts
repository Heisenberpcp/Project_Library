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
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title!: string;

  @IsString()
  @MaxLength(200)
  subtitle!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  author!: string;

  @IsUrl()
  @MaxLength(2048)
  posterUrl!: string;

  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  genres!: string[];

  @IsString()
  @MaxLength(5000)
  description!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(150)
  publisher!: string;

  @IsString()
  @MaxLength(32)
  publishedDate!: string;

  @IsInt()
  @Min(1)
  @Max(100000)
  pages!: number;

  @IsString()
  @MinLength(1)
  @MaxLength(50)
  language!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(17)
  isbn!: string;
}
