import { IsDateString, IsInt, Min } from 'class-validator';

export class CreateLoanDto {
  @IsInt()
  @Min(1)
  userId!: number;

  @IsInt()
  @Min(1)
  bookId!: number;

  @IsDateString()
  borrowDate!: string;

  @IsDateString()
  dueDate!: string;
}
