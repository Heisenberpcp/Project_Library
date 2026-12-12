import { IsDateString, IsInt, Min, ValidateIf } from 'class-validator';

export class UpdateLoanDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  userId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  bookId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsDateString()
  borrowDate?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsDateString()
  dueDate?: string;

  @ValidateIf((_object, value) => value !== undefined && value !== null)
  @IsDateString()
  returnedAt?: string | null;
}
