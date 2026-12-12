import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { BookModule } from './book/book.module.js';
import { LoanModule } from './loan/loan.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, UserModule, BookModule, LoanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
