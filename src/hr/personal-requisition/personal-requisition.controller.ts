// TEST/hr/personal-requisition/personal-requisition.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { PersonalRequisitionService } from './personal-requisition.service';
import { CreatePersonalRequisitionDto, UpdatePersonStatusDto } from './dtos/create-personal-requisition.dto';

@ApiTags('Personal Requisitions')
@Controller('personal-requisitions')
export class PersonalRequisitionController {
  constructor(private readonly service: PersonalRequisitionService) {}

  @Post('addPersonalRecuisition')
  @ApiOperation({ summary: 'Create personal requisition' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Requisition created successfully' })
  async create(@Body() createDto: CreatePersonalRequisitionDto) {
    return this.service.create(createDto);
  }

  @Get('readPersonalRecuisition/:departmentId')
  @ApiOperation({ summary: 'Get requisitions by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Requisitions found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  @Get('readAllPersonalRecuisition/:companyId')
  @ApiOperation({ summary: 'Get all requisitions by company' })
  @ApiParam({ name: 'companyId', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Requisitions found' })
  async findByCompany(@Param('companyId') companyId: string) {
    return this.service.findByCompany(companyId);
  }

  @Patch('updatePersonStatus')
  @ApiOperation({ summary: 'Update requisition status' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Status updated successfully' })
  async updateStatus(@Body() updateDto: UpdatePersonStatusDto) {
    return this.service.updateStatus(updateDto);
  }

  @Delete('deleteAllPersonalRecuision')
  @ApiOperation({ summary: 'Delete all requisitions' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All requisitions deleted successfully' })
  async removeAll() {
    return this.service.removeAll();
  }
}
