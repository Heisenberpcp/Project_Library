import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { withPrismaErrorHandling } from '../prisma/prisma-error.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';

@Injectable()
export class LoanService {
  constructor(private readonly prisma: PrismaService) {}

  create(createLoanDto: CreateLoanDto) {
    return withPrismaErrorHandling(() =>
      this.prisma.loan.create({
        data: {
          userId: createLoanDto.userId,
          bookId: createLoanDto.bookId,
          borrowDate: new Date(createLoanDto.borrowDate),
          dueDate: new Date(createLoanDto.dueDate),
        },
      }),
    );
  }

  findAll() {
    return this.prisma.loan.findMany({
      orderBy: { borrowDate: 'desc' },
    });
  }

  async findOne(id: number) {
    const loan = await this.prisma.loan.findUnique({ where: { id } });
    if (!loan) {
      throw new NotFoundException(`Loan with ID ${id} was not found`);
    }
    return loan;
  }

  update(id: number, updateLoanDto: UpdateLoanDto) {
    const { borrowDate, dueDate, returnedAt, ...relations } = updateLoanDto;
    return withPrismaErrorHandling(() =>
      this.prisma.loan.update({
        where: { id },
        data: {
          ...relations,
          ...(borrowDate !== undefined
            ? { borrowDate: new Date(borrowDate) }
            : {}),
          ...(dueDate !== undefined ? { dueDate: new Date(dueDate) } : {}),
          ...(returnedAt !== undefined
            ? {
                returnedAt: returnedAt === null ? null : new Date(returnedAt),
              }
            : {}),
        },
      }),
    );
  }

  async remove(id: number): Promise<void> {
    await withPrismaErrorHandling(() =>
      this.prisma.loan.delete({ where: { id } }),
    );
  }
}
