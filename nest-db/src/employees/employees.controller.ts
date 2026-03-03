import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './employees.entity';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeeService: EmployeesService) {}
  @Get()
  async getAllEmployees(): Promise<Employee[]> {
    return this.employeeService.getAll();
  }
  @Get(':id')
  async getEmployeeById(@Param('id') id: number): Promise<Employee> {
    return this.employeeService.getById(id);
  }

  @Post()
  async createEmployee(@Body() body: Partial<Employee>): Promise<Employee> {
    return this.employeeService.create(body);
  }
}
