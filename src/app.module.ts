import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { StudentModule } from './student/student.module.js';
import { PrismaModule } from './prisma/prisma.modul.js';

@Module({
  imports: [PrismaModule, StudentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}