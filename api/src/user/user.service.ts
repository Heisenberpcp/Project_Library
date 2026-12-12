import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { withPrismaErrorHandling } from '../prisma/prisma-error.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

const publicUserSelect = {
  id: true,
  name: true,
  username: true,
  email: true,
  role: true,
  phone: true,
  address: true,
  dateOfBirth: true,
  gender: true,
  status: true,
} satisfies Prisma.UserSelect;

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  create(createUserDto: CreateUserDto) {
    return withPrismaErrorHandling(() =>
      this.prisma.user.create({
        data: {
          name: createUserDto.name,
          username: createUserDto.username,
          email: createUserDto.email,
          role: createUserDto.role,
          ...(createUserDto.phone !== undefined
            ? { phone: createUserDto.phone }
            : {}),
          ...(createUserDto.address !== undefined
            ? { address: createUserDto.address }
            : {}),
          ...(createUserDto.dateOfBirth !== undefined
            ? { dateOfBirth: new Date(createUserDto.dateOfBirth) }
            : {}),
          ...(createUserDto.gender !== undefined
            ? { gender: createUserDto.gender }
            : {}),
          ...(createUserDto.status !== undefined
            ? { status: createUserDto.status }
            : {}),
        },
        select: publicUserSelect,
      }),
    );
  }

  findAll() {
    return this.prisma.user.findMany({
      orderBy: { name: 'asc' },
      select: publicUserSelect,
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: publicUserSelect,
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} was not found`);
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return withPrismaErrorHandling(() =>
      this.prisma.user.update({
        where: { id },
        data: {
          ...(updateUserDto.name !== undefined
            ? { name: updateUserDto.name }
            : {}),
          ...(updateUserDto.email !== undefined
            ? { email: updateUserDto.email }
            : {}),
          ...(updateUserDto.username !== undefined
            ? { username: updateUserDto.username }
            : {}),
          ...(updateUserDto.role !== undefined
            ? { role: updateUserDto.role }
            : {}),
          ...(updateUserDto.phone !== undefined
            ? { phone: updateUserDto.phone }
            : {}),
          ...(updateUserDto.address !== undefined
            ? { address: updateUserDto.address }
            : {}),
          ...(updateUserDto.dateOfBirth !== undefined
            ? { dateOfBirth: new Date(updateUserDto.dateOfBirth) }
            : {}),
          ...(updateUserDto.gender !== undefined
            ? { gender: updateUserDto.gender }
            : {}),
          ...(updateUserDto.status !== undefined
            ? { status: updateUserDto.status }
            : {}),
        },
        select: publicUserSelect,
      }),
    );
  }

  async remove(id: number): Promise<void> {
    const loanCount = await this.prisma.loan.count({
      where: { userId: id },
    });
    if (loanCount > 0) {
      throw new BadRequestException('A user with loans cannot be deleted');
    }

    await withPrismaErrorHandling(() =>
      this.prisma.user.delete({ where: { id } }),
    );
  }
}
