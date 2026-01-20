// TEST/account-creation/department/department.controller.ts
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
import { DepartmentService } from './department.service';
import { CreateDepartmentDto } from './dtos/create-department.dto';
import { UpdateDepartmentDto } from './dtos/update-department.dto';

@ApiTags('Departments')
@Controller('departments')
export class DepartmentController {
  constructor(private readonly departmentService: DepartmentService) {}

  @Post('create-department')
  @ApiOperation({ summary: 'Create departments in bulk' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Departments created successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Company not found' })
  async createBulk(@Body() createDepartmentDto: CreateDepartmentDto) {
    return this.departmentService.createBulk(createDepartmentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all departments' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of all departments' })
  async findAll() {
    const departments = await this.departmentService.findAll();
    return { status: true, data: departments };
  }

  @Get('get-department/:companyId')
  @ApiOperation({ summary: 'Get departments by company ID' })
  @ApiParam({ name: 'companyId', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Departments found' })
  async findByCompany(@Param('companyId') companyId: string) {
    const departments = await this.departmentService.findByCompany(companyId);
    return { status: true, data: departments };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get department by ID' })
  @ApiParam({ name: 'id', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Department found' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Department not found' })
  async findOne(@Param('id') id: string) {
    return this.departmentService.findOne(id);
  }

  @Patch('update-department')
  @ApiOperation({ summary: 'Update department' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Department updated successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Department not found' })
  async update(@Body() body: { id: string } & UpdateDepartmentDto) {
    const { id, ...updateData } = body;
    const department = await this.departmentService.update(id, updateData);
    return { status: true, message: 'Department updated successfully', data: department };
  }

  @Delete('delete-department/:departmentId')
  @ApiOperation({ summary: 'Delete department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Department deleted successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Department not found' })
  async remove(@Param('departmentId') id: string) {
    await this.departmentService.remove(id);
    return { status: true, message: 'Department deleted successfully' };
  }
}
