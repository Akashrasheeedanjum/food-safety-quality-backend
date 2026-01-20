// TEST/hr/trainer/trainer.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiConsumes } from '@nestjs/swagger';
import { TrainerService } from './trainer.service';
import { CreateTrainerDto, AssignTabsDto } from './dtos/create-trainer.dto';

@ApiTags('Trainers')
@Controller('trainers')
export class TrainerController {
  constructor(private readonly trainerService: TrainerService) {}

  @Post('addTrainer')
  @ApiOperation({ summary: 'Create trainer with file uploads' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Trainer created successfully' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'UserName already exists' })
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'TrainerImage', maxCount: 1 },
      { name: 'TrainerDocument', maxCount: 1 },
    ]),
  )
  async create(
    @Body() createTrainerDto: CreateTrainerDto,
    @UploadedFiles() files: { TrainerImage?: Express.Multer.File[]; TrainerDocument?: Express.Multer.File[] },
  ) {
    return this.trainerService.create(createTrainerDto, files);
  }

  @Get('readTrainer/:departmentId')
  @ApiOperation({ summary: 'Get trainers by department' })
  @ApiParam({ name: 'departmentId', description: 'Department ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Trainers found' })
  async findByDepartment(@Param('departmentId') departmentId: string) {
    return this.trainerService.findByDepartment(departmentId);
  }

  @Patch('trainer/assign-tabs/:trainerId')
  @ApiOperation({ summary: 'Assign tabs to trainer' })
  @ApiParam({ name: 'trainerId', description: 'Trainer ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Tabs assigned successfully' })
  async assignTabs(@Param('trainerId') trainerId: string, @Body() body: AssignTabsDto) {
    return this.trainerService.assignTabs(trainerId, body.Tabs);
  }

  @Delete('deleteTrainer/:id')
  @ApiOperation({ summary: 'Delete trainer by id' })
  @ApiParam({ name: 'id', description: 'Trainer ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Trainer deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.trainerService.remove(id);
  }

  @Delete('deleteAllTrainers')
  @ApiOperation({ summary: 'Delete all trainers' })
  @ApiResponse({ status: HttpStatus.OK, description: 'All trainers deleted successfully' })
  async removeAll() {
    return this.trainerService.removeAll();
  }
}
