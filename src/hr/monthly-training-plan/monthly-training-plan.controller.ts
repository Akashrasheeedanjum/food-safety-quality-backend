// TEST/hr/monthly-training-plan/monthly-training-plan.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiConsumes } from '@nestjs/swagger';
import { MonthlyTrainingPlanService } from './monthly-training-plan.service';
import { CreateMonthlyTrainingPlanDto, AssignEmployeeDto, UpdateTrainingStatusDto, UploadImagesDto } from './dtos/create-monthly-training-plan.dto';

@ApiTags('Monthly Training Plans')
@Controller('monthly-training-plans')
export class MonthlyTrainingPlanController {
  constructor(private readonly service: MonthlyTrainingPlanService) {}

  @Post('addMonthlyPlan')
  @ApiOperation({ summary: 'Create monthly training plan' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Plan created successfully' })
  async create(@Body() createDto: CreateMonthlyTrainingPlanDto) {
    return this.service.create(createDto);
  }

  @Get('readMonthlyPlan/:departmentId')
  @ApiOperation({ summary: 'Get monthly plans by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Plans found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  @Patch('assignEmployee')
  @ApiOperation({ summary: 'Assign employees to monthly plan' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Employees assigned successfully' })
  async assignEmployee(@Body() assignDto: AssignEmployeeDto) {
    return this.service.assignEmployee(assignDto);
  }

  @Patch('update-training-status')
  @ApiOperation({ summary: 'Update training status' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Status updated successfully' })
  async updateTrainingStatus(@Body() updateDto: UpdateTrainingStatusDto[]) {
    return this.service.updateTrainingStatus(updateDto);
  }

  @Patch('upload-images')
  @ApiOperation({ summary: 'Upload images to monthly plan' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: HttpStatus.OK, description: 'Images uploaded successfully' })
  @UseInterceptors(FilesInterceptor('Images'))
  async uploadImages(@Body() body: UploadImagesDto, @UploadedFiles() files: Express.Multer.File[]) {
    return this.service.uploadImages(body.planId, files);
  }

  @Delete('deleteMonthlyPlan/:id')
  @ApiOperation({ summary: 'Delete monthly plan by id' })
  @ApiParam({ name: 'id', description: 'Plan ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Plan deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Delete('deleteAllMonthlyPlans')
  @ApiOperation({ summary: 'Delete all monthly plans' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All plans deleted successfully' })
  async removeAll() {
    return this.service.removeAll();
  }
}
