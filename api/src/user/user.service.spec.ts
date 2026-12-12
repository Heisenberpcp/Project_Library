import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotFoundException } from '@nestjs/common';
import { UserRole } from './dto/create-user.dto.js';

describe('UserService', () => {
  let service: UserService;
  const prisma = {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
    loan: {
      count: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns 404 for a user that does not exist', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.findOne(42)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('creates a user without authentication credentials', async () => {
    const publicUser = {
      id: 1,
      name: 'Alex Morgan',
      username: 'alex.morgan',
      email: 'alex@example.edu',
      role: UserRole.USER,
      phone: null,
      address: null,
      dateOfBirth: null,
      gender: null,
      status: 'active',
    };
    prisma.user.create.mockResolvedValue(publicUser);

    const result = await service.create({
      name: publicUser.name,
      username: publicUser.username,
      email: publicUser.email,
      role: UserRole.USER,
    });

    expect(prisma.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          name: publicUser.name,
          username: publicUser.username,
          email: publicUser.email,
          role: UserRole.USER,
        }),
        select: expect.not.objectContaining({ password: true }),
      }),
    );
    expect(result).toEqual(publicUser);
  });

  it('rejects deleting a user with loans', async () => {
    prisma.loan.count.mockResolvedValue(1);

    await expect(service.remove(1)).rejects.toThrow(
      'A user with loans cannot be deleted',
    );
    expect(prisma.user.delete).not.toHaveBeenCalled();
  });
});
