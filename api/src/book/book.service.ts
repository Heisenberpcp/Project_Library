import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { withPrismaErrorHandling } from '../prisma/prisma-error.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BookService {
  constructor(private readonly prisma: PrismaService) {}

  create(createBookDto: CreateBookDto) {
    return withPrismaErrorHandling(() =>
      this.prisma.book.create({
        data: {
          title: createBookDto.title,
          subtitle: createBookDto.subtitle,
          author: createBookDto.author,
          posterUrl: createBookDto.posterUrl,
          genres: createBookDto.genres,
          description: createBookDto.description,
          publisher: createBookDto.publisher,
          publishedDate: createBookDto.publishedDate,
          pages: createBookDto.pages,
          language: createBookDto.language,
          isbn: createBookDto.isbn,
        },
      }),
    );
  }

  findAll() {
    return this.prisma.book.findMany({ orderBy: { title: 'asc' } });
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} was not found`);
    }
    return book;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return withPrismaErrorHandling(() =>
      this.prisma.book.update({
        where: { id },
        data: {
          ...(updateBookDto.title !== undefined
            ? { title: updateBookDto.title }
            : {}),
          ...(updateBookDto.subtitle !== undefined
            ? { subtitle: updateBookDto.subtitle }
            : {}),
          ...(updateBookDto.author !== undefined
            ? { author: updateBookDto.author }
            : {}),
          ...(updateBookDto.posterUrl !== undefined
            ? { posterUrl: updateBookDto.posterUrl }
            : {}),
          ...(updateBookDto.genres !== undefined
            ? { genres: updateBookDto.genres }
            : {}),
          ...(updateBookDto.description !== undefined
            ? { description: updateBookDto.description }
            : {}),
          ...(updateBookDto.publisher !== undefined
            ? { publisher: updateBookDto.publisher }
            : {}),
          ...(updateBookDto.publishedDate !== undefined
            ? { publishedDate: updateBookDto.publishedDate }
            : {}),
          ...(updateBookDto.pages !== undefined
            ? { pages: updateBookDto.pages }
            : {}),
          ...(updateBookDto.language !== undefined
            ? { language: updateBookDto.language }
            : {}),
          ...(updateBookDto.isbn !== undefined
            ? { isbn: updateBookDto.isbn }
            : {}),
        },
      }),
    );
  }

  async remove(id: number): Promise<void> {
    const loanCount = await this.prisma.loan.count({
      where: { bookId: id },
    });
    if (loanCount > 0) {
      throw new BadRequestException('A book with loans cannot be deleted');
    }

    await withPrismaErrorHandling(() =>
      this.prisma.book.delete({ where: { id } }),
    );
  }
}
