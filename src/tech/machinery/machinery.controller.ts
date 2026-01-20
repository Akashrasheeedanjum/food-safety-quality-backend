// TEST/tech/machinery/machinery.controller.ts
import { Controller, Get, Post, Body, Param, Delete, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { MachineryService } from './machinery.service';
import { CreateMachineryDto } from './dtos/create-machinery.dto';

@ApiTags('Machinery')
@Controller('machinery')
export class MachineryController {
  constructor(private readonly service: MachineryService) {}

  @Post('addMachinery')
  @ApiOperation({ summary: 'Create machinery' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Machinery created successfully' })
  async create(@Body() createDto: CreateMachineryDto) {
    return this.service.create(createDto);
  }

  @Get('readAllMachinery/:departmentId')
  @ApiOperation({ summary: 'Get all machinery by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Machinery found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  @Get('readMachinery/:id')
  @ApiOperation({ summary: 'Get machinery by ID' })
  @ApiParam({ name: 'id', description: 'Machinery ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Machinery found' })
  async findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Delete('deleteMachinery/:id')
  @ApiOperation({ summary: 'Delete machinery by ID' })
  @ApiParam({ name: 'id', description: 'Machinery ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Machinery deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Delete('deleteAllMachinery')
  @ApiOperation({ summary: 'Delete all machinery' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All machinery deleted successfully' })
  async removeAll() {
    return this.service.removeAll();
  }
}
