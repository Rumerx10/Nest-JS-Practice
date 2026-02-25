import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Patch,
  Delete,
} from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}
  @Get()
  getAllStudents() {
    return this.studentService.getAllStudents();
  }
  @Get(':id')
  getStudentById(@Param('id') id: number) {
    return this.studentService.getStudentById(Number(id));
  }
  @Post()
  create(@Body() data: { name: string; age: number }) {
    return this.studentService.createStudent(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: { name: string; age: number }) {
    return this.studentService.updateStudent(Number(id), data);
  }

  @Patch(':id')
  patch(
    @Param('id') id: number,
    @Body() data: Partial<{ name: string; age: number }>,
  ) {
    return this.studentService.patchStudent(Number(id), data);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.studentService.deleteStudent(Number(id));
  }
}
