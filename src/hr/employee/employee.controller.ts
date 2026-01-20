// TEST/hr/employee/employee.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dtos/create-employee.dto';
import { UpdateEmployeeDto } from './dtos/update-employee.dto';
import { UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@ApiTags('Employees')
@Controller('employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Post('addEmployee')
  @ApiOperation({ summary: 'Create new employee' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Employee created successfully' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Employee email already exists' })
  async create(@Body() createEmployeeDto: CreateEmployeeDto) {
    return this.employeeService.create(createEmployeeDto);
  }

  @Get('readEmployee/:departmentId')
  @ApiOperation({ summary: 'Get employees by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employees found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.employeeService.findByDepartment(departmentId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all employees' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of all employees' })
  async findAll() {
    return this.employeeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get employee by ID' })
  @ApiParam({ name: 'id', description: 'Employee ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employee found' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Employee not found' })
  async findOne(@Param('id') id: string) {
    return this.employeeService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update employee' })
  @ApiParam({ name: 'id', description: 'Employee ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employee updated successfully' })
  async update(@Param('id') id: string, @Body() updateEmployeeDto: UpdateEmployeeDto) {
    return this.employeeService.update(id, updateEmployeeDto);
  }
  

@Get('readEmployee/:departmentId')
async readEmployee(@Param('departmentId') departmentId: string) {
  return this.employeeService.readEmployee(departmentId);
}

@Post('create-employee-with-files')
@UseInterceptors(FileFieldsInterceptor([
  { name: 'Image', maxCount: 1 },
  { name: 'CV', maxCount: 1 },
]))
async createEmployeeWithFiles(
  @Body() createEmployeeDto: any,
  @UploadedFiles() files?: { Image?: Express.Multer.File[], CV?: Express.Multer.File[] },
) {
  return this.employeeService.createEmployeeWithFiles(createEmployeeDto, files);
}


  @Delete('deleteEmployee/:id')
  @ApiOperation({ summary: 'Delete employee' })
  @ApiParam({ name: 'id', description: 'Employee ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employee deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.employeeService.remove(id);
  }

  @Delete('deleteAllEmployees')
  @ApiOperation({ summary: 'Delete all employees' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All employees deleted successfully' })
  async removeAll() {
    return this.employeeService.removeAll();
  }
}
