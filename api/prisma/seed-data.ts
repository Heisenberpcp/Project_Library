import type { Prisma } from '@prisma/client';

export const seedUsers = [
  {
    name: 'Alex Morgan',
    username: 'alex.morgan',
    email: 'alex.morgan@example.edu',
    role: 'user',
    status: 'active',
  },
  {
    name: 'Jamie Chen',
    username: 'jamie.chen',
    email: 'jamie.chen@example.edu',
    role: 'user',
    status: 'active',
  },
] satisfies Prisma.UserCreateInput[];

export const seedBooks = [
  {
    title: 'Clean Code',
    subtitle: 'A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    posterUrl: 'https://example.com/clean-code.jpg',
    genres: ['software engineering', 'programming'],
    description: 'A practical guide to writing readable and maintainable code.',
    publisher: 'Prentice Hall',
    publishedDate: '2008-08-01',
    pages: 464,
    language: 'English',
    isbn: '9780132350884',
  },
  {
    title: 'The Pragmatic Programmer',
    subtitle: 'Your Journey to Mastery',
    author: 'David Thomas and Andrew Hunt',
    posterUrl: 'https://example.com/pragmatic-programmer.jpg',
    genres: ['software engineering', 'programming'],
    description: 'Practical advice for building and maintaining software.',
    publisher: 'Addison-Wesley',
    publishedDate: '2019-09-13',
    pages: 352,
    language: 'English',
    isbn: '9780135957059',
  },
  {
    title: 'Introduction to Algorithms',
    subtitle: 'Fourth Edition',
    author:
      'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein',
    posterUrl: 'https://example.com/introduction-to-algorithms.jpg',
    genres: ['algorithms', 'computer science'],
    description:
      'A comprehensive introduction to algorithms and data structures.',
    publisher: 'MIT Press',
    publishedDate: '2022-04-05',
    pages: 1312,
    language: 'English',
    isbn: '9780262046305',
  },
] satisfies Prisma.BookCreateInput[];

export interface SeedLoan {
  userEmail: string;
  bookIsbn: string;
  borrowDate: string;
  dueDate: string;
  returnedAt?: string;
}

export const seedLoans: SeedLoan[] = [
  {
    userEmail: 'alex.morgan@example.edu',
    bookIsbn: '9780132350884',
    borrowDate: '2026-12-01T09:00:00.000Z',
    dueDate: '2026-12-15T09:00:00.000Z',
  },
  {
    userEmail: 'jamie.chen@example.edu',
    bookIsbn: '9780135957059',
    borrowDate: '2026-12-05T10:30:00.000Z',
    dueDate: '2026-12-19T10:30:00.000Z',
    returnedAt: '2026-12-12T08:00:00.000Z',
  },
];
