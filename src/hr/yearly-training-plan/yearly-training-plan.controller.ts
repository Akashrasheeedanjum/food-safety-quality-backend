// TEST/hr/yearly-training-plan/yearly-training-plan.controller.ts
import { Controller, Get, Post, Body, Param, Delete, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { YearlyTrainingPlanService } from './yearly-training-plan.service';
import { CreateYearlyTrainingPlanDto } from './dtos/create-yearly-training-plan.dto';

@ApiTags('Yearly Training Plans')
@Controller('yearly-training-plans')
export class YearlyTrainingPlanController {
  constructor(private readonly service: YearlyTrainingPlanService) {}

  @Post('addYearlyPlan')
  @ApiOperation({ summary: 'Create or update yearly training plan' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Plan created/updated successfully' })
  async create(@Body() createDto: CreateYearlyTrainingPlanDto) {
    return this.service.create(createDto);
  }

  @Get('readYearlyPlan/:departmentId')
  @ApiOperation({ summary: 'Get yearly plans by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Plans found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  @Delete('deleteYearlyPlan/:id')
  @ApiOperation({ summary: 'Delete yearly plan by id' })
  @ApiParam({ name: 'id', description: 'Plan ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Plan deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Delete('deleteAllYearlyPlans')
  @ApiOperation({ summary: 'Delete all yearly plans' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All plans deleted successfully' })
  async removeAll() {
    return this.service.removeAll();
  }
}
