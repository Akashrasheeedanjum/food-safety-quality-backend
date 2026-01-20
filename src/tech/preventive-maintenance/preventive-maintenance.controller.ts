import { Controller, Post, Get, Delete, Param, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { PreventiveMaintenanceService } from './preventive-maintenance.service';
import { CreatePreventiveMaintenanceDto } from './dtos/create-preventive-maintenance.dto';

@ApiTags('Preventive Maintenance')
@Controller()
export class PreventiveMaintenanceController {
  constructor(private readonly maintenanceService: PreventiveMaintenanceService) {}

  @Post('addPreventiveMaintaince/:MachineId')
  @ApiOperation({ summary: 'Add preventive maintenance record' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('Image'))
  async create(
    @Param('MachineId') machineId: string,
    @Body() dto: CreatePreventiveMaintenanceDto,
    @UploadedFile() image?: Express.Multer.File,
  ) {
    dto.machineId = machineId;
    return this.maintenanceService.create(dto, image);
  }

  @Get('getAllMaintenanceRecords/:departmentId')
  @ApiOperation({ summary: 'Get all maintenance records by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.maintenanceService.findAll(departmentId);
  }

  @Get('getMaintenanceByMachineId/:MachineId/:departmentId')
  @ApiOperation({ summary: 'Get maintenance records by machine ID' })
  async findByMachineId(
    @Param('MachineId') machineId: string,
    @Param('departmentId') departmentId: string,
  ) {
    return this.maintenanceService.findByMachineId(machineId, departmentId);
  }

  @Get('getMaintenanceById/:MaintainanceId')
  @ApiOperation({ summary: 'Get maintenance record by ID' })
  async findById(@Param('MaintainanceId') id: string) {
    return this.maintenanceService.findById(id);
  }

  @Delete('deleteAllMaintenanceRecords')
  @ApiOperation({ summary: 'Delete all maintenance records' })
  async removeAll() {
    return this.maintenanceService.removeAll();
  }

  @Delete('deleteMaintenanceById/:MaintainanceId')
  @ApiOperation({ summary: 'Delete maintenance record by ID' })
  async remove(@Param('MaintainanceId') id: string) {
    return this.maintenanceService.remove(id);
  }
}
