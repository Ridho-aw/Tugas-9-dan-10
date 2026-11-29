import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { randomUUID } from 'crypto';
import { Student } from './entities/student.entity.js';

@Injectable()
export class StudentService {
  private students: Student[] = [];


  create(dto: CreateStudentDto): Student {
    const students: Student = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email,
      major: dto.email,
    };
    this.students.push(students);
    return students;
  }

  findAll(): Student[] {
    return this.students;
  }

  findOne(id: string): Student {
    const students = this.students.find((t) => t.id === id);
    if (!students) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return students;
  }

  update(id: string, dto: UpdateStudentDto): Student {
    const students = this.findOne(id);
    Object.assign(students, dto)
    return students;
  }

  remove(id: string): void {
    const students = this.findOne(id);
    this.students = this.students.filter((s) => s.id !== students.id)
  }
}
