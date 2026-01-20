// TEST/tech/equipment/equipment.controller.ts
import { Controller, Get, Post, Body, Param, Delete, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { EquipmentService } from './equipment.service';
import { CreateEquipmentDto } from './dtos/create-equipment.dto';

@ApiTags('Equipment')
@Controller('equipment')
export class EquipmentController {
  constructor(private readonly service: EquipmentService) {}

  @Post('addEquipment')
  @ApiOperation({ summary: 'Create equipment' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Equipment created successfully' })
  async create(@Body() createDto: CreateEquipmentDto) {
    return this.service.create(createDto);
  }

  @Get('readAllEquipment/:departmentId')
  @ApiOperation({ summary: 'Get all equipment by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Equipment found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  @Get('readEquipment/:id')
  @ApiOperation({ summary: 'Get equipment by ID' })
  @ApiParam({ name: 'id', description: 'Equipment ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Equipment found' })
  async findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Delete('deleteEquipment/:id')
  @ApiOperation({ summary: 'Delete equipment by ID' })
  @ApiParam({ name: 'id', description: 'Equipment ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Equipment deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Delete('deleteAllEquipment')
  @ApiOperation({ summary: 'Delete all equipment' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All equipment deleted successfully' })
  async removeAll() {
    return this.service.removeAll();
  }
}
