import { Controller, Post, Get, Param, Body, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { CalibrationRecordService } from './calibration-record.service';
import { CreateCalibrationRecordDto } from './dtos/create-calibration-record.dto';

@ApiTags('Calibration Records')
@Controller()
export class CalibrationRecordController {
  constructor(private readonly calibrationRecordService: CalibrationRecordService) {}

  @Post('addCalibration/:EquipmentId')
  @ApiOperation({ summary: 'Add calibration record for equipment' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'Image', maxCount: 1 },
      { name: 'Certificate', maxCount: 1 },
      { name: 'exCertificate', maxCount: 1 },
      { name: 'masterCertificate', maxCount: 1 },
    ]),
  )
  async create(
    @Param('EquipmentId') equipmentId: string,
    @Body() dto: CreateCalibrationRecordDto,
    @UploadedFiles() files: {
      Image?: Express.Multer.File[];
      Certificate?: Express.Multer.File[];
      exCertificate?: Express.Multer.File[];
      masterCertificate?: Express.Multer.File[];
    },
  ) {
    dto.equipmentId = equipmentId;
    return this.calibrationRecordService.create(dto, files);
  }

  @Get('readAllCalibration/:departmentId')
  @ApiOperation({ summary: 'Get all calibration records by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.calibrationRecordService.findAll(departmentId);
  }

  @Get('readCalibrationByEquipmentId/:equipmentId/:departmentId')
  @ApiOperation({ summary: 'Get calibration records by equipment ID' })
  async findByEquipmentId(
    @Param('equipmentId') equipmentId: string,
    @Param('departmentId') departmentId: string,
  ) {
    return this.calibrationRecordService.findByEquipmentId(equipmentId, departmentId);
  }
}
