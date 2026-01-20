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
import { ModuleService } from './modules.service';
import { CreateModuleDto } from './dtos/create-modules.dto';
import { UpdateModuleDto } from './dtos/update-modules.dto';

@ApiTags('Modules')
@Controller('modules')
export class ModuleController {
  constructor(private readonly moduleService: ModuleService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new module' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Module created successfully' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Module ID already exists' })
  async create(@Body() createModuleDto: CreateModuleDto) {
    return this.moduleService.create(createModuleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all modules' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of all modules' })
  async findAll() {
    return this.moduleService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get module by ID' })
  @ApiParam({ name: 'id', description: 'Module ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Module found' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module not found' })
  async findOne(@Param('id') id: string) {
    return this.moduleService.findOne(id);
  }

  @Get('by-company/:companyId')
  @ApiOperation({ summary: 'Get modules by company ID' })
  @ApiParam({ name: 'companyId', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Modules found' })
  async findByCompany(@Param('companyId') companyId: string) {
    return this.moduleService.findByCompany(companyId);
  }

  @Get('by-module-id/:moduleId')
  @ApiOperation({ summary: 'Get module by Module ID' })
  @ApiParam({ name: 'moduleId', description: 'Module ID (e.g., M001)' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Module found' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module not found' })
  async findByModuleId(@Param('moduleId') moduleId: string) {
    return this.moduleService.findByModuleId(moduleId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update module' })
  @ApiParam({ name: 'id', description: 'Module ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Module updated successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module not found' })
  async update(@Param('id') id: string, @Body() updateModuleDto: UpdateModuleDto) {
    return this.moduleService.update(id, updateModuleDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete module' })
  @ApiParam({ name: 'id', description: 'Module ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Module deleted successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module not found' })
  async remove(@Param('id') id: string) {
    await this.moduleService.remove(id);
    return { message: 'Module deleted successfully' };
  }
}
