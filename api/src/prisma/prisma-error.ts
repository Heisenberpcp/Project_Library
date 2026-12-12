import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

export async function withPrismaErrorHandling<T>(
  operation: () => Promise<T>,
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException('The requested record was not found');
      }

      if (error.code === 'P2002') {
        throw new BadRequestException(
          'A record with the same unique value already exists',
        );
      }

      if (error.code === 'P2003') {
        throw new BadRequestException(
          'The record references a related resource that does not exist or cannot be deleted',
        );
      }
    }

    throw error;
  }
}
