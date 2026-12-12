import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { ApiExceptionFilter } from '../src/utils/api-exception.filter.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const bookInput = {
    title: 'Clean Code',
    subtitle: 'A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    posterUrl: 'https://example.com/clean-code.jpg',
    genres: ['software engineering', 'programming'],
    description: 'A book about writing maintainable software.',
    publisher: 'Prentice Hall',
    publishedDate: '2008-08-01',
    pages: 464,
    language: 'English',
    isbn: '9780132350884',
  };
  const book = { id: 1, ...bookInput };
  const prisma = {
    book: {
      create: vi.fn(),
      delete: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    loan: {
      count: vi.fn(),
    },
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );
    app.useGlobalFilters(new ApiExceptionFilter());
    await app.init();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the root response', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('creates a book with status 201', async () => {
    prisma.book.create.mockResolvedValue(book);

    await request(app.getHttpServer())
      .post('/books')
      .send(bookInput)
      .expect(201)
      .expect(book);
  });

  it('returns a consistent validation error for unknown fields', async () => {
    const response = await request(app.getHttpServer())
      .post('/books')
      .send({
        ...bookInput,
        unexpected: true,
      })
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      message: expect.arrayContaining(['property unexpected should not exist']),
      error: 'Bad Request',
    });
  });

  it('does not accept password fields before authentication is added', async () => {
    const response = await request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'Alex Morgan',
        username: 'alex.morgan',
        email: 'alex@example.edu',
        role: 'user',
        password: 'StrongPass123!',
      })
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      message: expect.arrayContaining(['property password should not exist']),
      error: 'Bad Request',
    });
  });

  it('rejects invalid IDs with status 400', async () => {
    const response = await request(app.getHttpServer())
      .get('/books/not-an-integer')
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      message: expect.any(Array),
      error: 'Bad Request',
    });
  });

  it('rejects null for a required book field', async () => {
    const response = await request(app.getHttpServer())
      .post('/books')
      .send({
        ...bookInput,
        title: null,
      })
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      message: expect.any(Array),
      error: 'Bad Request',
    });
  });

  it('returns 404 for a missing user', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    const response = await request(app.getHttpServer())
      .get('/users/42')
      .expect(404);

    expect(response.body).toMatchObject({
      statusCode: 404,
      message: ['User with ID 42 was not found'],
      error: 'Not Found',
    });
  });

  it('deletes a book with status 204 and no body', async () => {
    prisma.loan.count.mockResolvedValue(0);
    prisma.book.delete.mockResolvedValue(book);

    const response = await request(app.getHttpServer())
      .delete('/books/1')
      .expect(204);

    expect(response.text).toBe('');
  });

  it('returns 400 when deleting a book with loans', async () => {
    prisma.loan.count.mockResolvedValue(1);

    const response = await request(app.getHttpServer())
      .delete('/books/1')
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      message: ['A book with loans cannot be deleted'],
      error: 'Bad Request',
    });
  });

  afterEach(async () => {
    await app.close();
  });
});
