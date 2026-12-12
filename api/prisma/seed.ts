import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { seedBooks, seedLoans, seedUsers } from './seed-data.js';

const prisma = new PrismaClient();

try {
  for (const user of seedUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }

  for (const book of seedBooks) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book,
    });
  }

  for (const loan of seedLoans) {
    const user = await prisma.user.findUniqueOrThrow({
      where: { email: loan.userEmail },
      select: { id: true },
    });
    const book = await prisma.book.findUniqueOrThrow({
      where: { isbn: loan.bookIsbn },
      select: { id: true },
    });
    const borrowDate = new Date(loan.borrowDate);
    const existingLoan = await prisma.loan.findFirst({
      where: { userId: user.id, bookId: book.id, borrowDate },
      select: { id: true },
    });

    if (!existingLoan) {
      await prisma.loan.create({
        data: {
          userId: user.id,
          bookId: book.id,
          borrowDate,
          dueDate: new Date(loan.dueDate),
          ...(loan.returnedAt !== undefined
            ? { returnedAt: new Date(loan.returnedAt) }
            : {}),
        },
      });
    }
  }

  console.log(
    `Seeded ${seedUsers.length} users, ${seedBooks.length} books, and ${seedLoans.length} loans.`,
  );
} finally {
  await prisma.$disconnect();
}
