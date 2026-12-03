import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '@prisma/client';


const STUDENT_SAFE_SELECT = {
  id: true,
  name: true,
  email: true,
  major: true,
  role: true,
};

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) { }

  async findAll() {
    return this.prisma.student.findMany({
      select: STUDENT_SAFE_SELECT,
    });
  }

  async findOne(id: string) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      select: STUDENT_SAFE_SELECT,
    });
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return student;
  }

  async update(id: string, dto: UpdateStudentDto) {
    try {
      return await this.prisma.student.update({
        where: { id },
        data: dto,
        select: STUDENT_SAFE_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.student.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
      }
      throw error;
    }
  }
}