// TEST/hr/training/training.controller.ts
import { Controller, Get, Post, Body, Param, Delete, HttpStatus, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiConsumes } from '@nestjs/swagger';
import { TrainingService } from './training.service';
import { CreateTrainingDto } from './dtos/create-training.dto';

@ApiTags('Trainings')
@Controller('trainings')
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @Post('addTraining')
  @ApiOperation({ summary: 'Create training with material upload' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Training created successfully' })
  @UseInterceptors(FileFieldsInterceptor([{ name: 'TrainingMaterial', maxCount: 1 }]))
  async create(
    @Body() createTrainingDto: CreateTrainingDto,
    @UploadedFiles() files: { TrainingMaterial?: Express.Multer.File[] },
  ) {
    return this.trainingService.create(createTrainingDto, files);
  }

  @Get('readTraining/:departmentId')
  @ApiOperation({ summary: 'Get trainings by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Trainings found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.trainingService.findByDepartment(departmentId);
  }

  @Delete('deleteTraining/:id')
  @ApiOperation({ summary: 'Delete training by id' })
  @ApiParam({ name: 'id', description: 'Training ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Training deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.trainingService.remove(id);
  }

  @Delete('deleteAllTrainings')
  @ApiOperation({ summary: 'Delete all trainings' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All trainings deleted successfully' })
  async removeAll() {
    return this.trainingService.removeAll();
  }
}
