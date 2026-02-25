import { Controller, Get } from '@nestjs/common';

@Controller('employee')
export class EmployeeController {
  @Get()
  getEmployee(): string {
    return 'Employee data fetched successfully!';
  }
}
