CREATE TYPE "UserRole" AS ENUM ('admin', 'user');
CREATE TYPE "UserStatus" AS ENUM ('active', 'inactive', 'suspended');

CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "username" VARCHAR(30) NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "role" "UserRole" NOT NULL,
    "phone" VARCHAR(32),
    "address" VARCHAR(255),
    "dateOfBirth" TIMESTAMP(3),
    "gender" VARCHAR(30),
    "status" "UserStatus" NOT NULL DEFAULT 'active',
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Book" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "subtitle" VARCHAR(200) NOT NULL,
    "author" VARCHAR(120) NOT NULL,
    "posterUrl" VARCHAR(2048) NOT NULL,
    "genres" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "description" TEXT NOT NULL,
    "publisher" VARCHAR(150) NOT NULL,
    "publishedDate" VARCHAR(32) NOT NULL,
    "pages" INTEGER NOT NULL,
    "language" VARCHAR(50) NOT NULL,
    "isbn" VARCHAR(17) NOT NULL,
    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Loan" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "bookId" INTEGER NOT NULL,
    "borrowDate" TIMESTAMP(3) NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "returnedAt" TIMESTAMP(3),
    CONSTRAINT "Loan_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_username_key" ON "User"("username");
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "Book_isbn_key" ON "Book"("isbn");
CREATE INDEX "Loan_userId_idx" ON "Loan"("userId");
CREATE INDEX "Loan_bookId_idx" ON "Loan"("bookId");
CREATE INDEX "Loan_dueDate_idx" ON "Loan"("dueDate");

ALTER TABLE "Loan"
    ADD CONSTRAINT "Loan_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Loan"
    ADD CONSTRAINT "Loan_bookId_fkey"
    FOREIGN KEY ("bookId") REFERENCES "Book"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;
