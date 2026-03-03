import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    {
      id: 1,
      name: 'Hasan',
      age: 27,
    },
    {
      id: 2,
      name: 'Rume',
      age: 28,
    },
  ];

  getAllStudents() {
    return this.students;
  }
  getStudentById(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student)
      throw new NotFoundException(`Student with id ${id} not found`);
    return student;
  }
  createStudent(data: { name: string; age: number }) {
    const newStudent = { id: Date.now(), ...data };
    this.students.push(newStudent);
    return newStudent;
  }
  //put
  updateStudent(id: number, data: { name: string; age: number }) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student with id ${id} not found!`);
    } else {
      this.students[index] = { id, ...data };
      return this.students[index];
    }
  }
  //patch
  patchStudent(id: number, data: Partial<{ name: string; age: number }>) {
    const student = this.getStudentById(id);
    Object.assign(student, data);
    return student;
  }

  //delete
  deleteStudent(id: number) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student with id ${id} not found!`);
    }
    const deleted = this.students.splice(index, 1);
    return {
      message: `Student with id ${id} is deleted successfully!`,
      student: deleted[0],
    };
  }
}
