import { Test, TestingModule } from '@nestjs/testing';
import { BookService } from './book.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotFoundException } from '@nestjs/common';

describe('BookService', () => {
  let service: BookService;
  const prisma = {
    book: {
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
    loan: {
      count: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<BookService>(BookService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns 404 for a book that does not exist', async () => {
    prisma.book.findUnique.mockResolvedValue(null);

    await expect(service.findOne(42)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects deleting a book with loans', async () => {
    prisma.loan.count.mockResolvedValue(1);

    await expect(service.remove(1)).rejects.toThrow(
      'A book with loans cannot be deleted',
    );
    expect(prisma.book.delete).not.toHaveBeenCalled();
  });
});
