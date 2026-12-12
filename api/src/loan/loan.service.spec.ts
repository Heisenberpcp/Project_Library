import { Test, TestingModule } from '@nestjs/testing';
import { LoanService } from './loan.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('LoanService', () => {
  let service: LoanService;
  const prisma = {
    loan: {
      create: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoanService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<LoanService>(LoanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('converts loan dates to Date objects before persisting', async () => {
    prisma.loan.create.mockResolvedValue({});

    await service.create({
      userId: 1,
      bookId: 2,
      borrowDate: '2026-12-16T12:00:00.000Z',
      dueDate: '2026-12-30T12:00:00.000Z',
    });

    expect(prisma.loan.create).toHaveBeenCalledWith({
      data: {
        userId: 1,
        bookId: 2,
        borrowDate: new Date('2026-12-16T12:00:00.000Z'),
        dueDate: new Date('2026-12-30T12:00:00.000Z'),
      },
    });
  });
});
