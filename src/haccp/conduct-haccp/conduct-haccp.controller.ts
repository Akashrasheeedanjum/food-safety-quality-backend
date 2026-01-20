import { Controller, Post, Get, Put, Patch, Delete, Body, Param } from '@nestjs/common';
import { ConductHaccpService } from './conduct-haccp.service';
import { CreateConductHaccpDto } from './dtos/create-conduct-haccp.dto';
import { UpdateConductHaccpDto } from './dtos/update-conduct-haccp.dto';
import { ApproveConductHaccpDto } from './dtos/approve-conduct-haccp.dto';
import { DisapproveConductHaccpDto } from './dtos/disapprove-conduct-haccp.dto';

@Controller('conduct-haccp')
export class ConductHaccpController {
  constructor(private readonly conductHaccpService: ConductHaccpService) {}

  @Post('create-conduct-haccp')
  async createConductHaccp(@Body() createConductHaccpDto: CreateConductHaccpDto) {
    return this.conductHaccpService.createConductHaccp(createConductHaccpDto);
  }

  @Get('get-all-conduct-haccp/:departmentId')
  async getAllConductHaccp(@Param('departmentId') departmentId: string) {
    return this.conductHaccpService.getAllConductHaccp(departmentId);
  }

  @Get('get-approved-conduct-haccp/:departmentId')
  async getApprovedConductHaccp(@Param('departmentId') departmentId: string) {
    return this.conductHaccpService.getApprovedConductHaccp(departmentId);
  }

  @Get('get-conduct-haccp/:haccpId')
  async getConductHaccp(@Param('haccpId') haccpId: string) {
    return this.conductHaccpService.getConductHaccp(haccpId);
  }

  @Delete('delete-conduct-haccp')
  async deleteConductHaccp(@Body('id') id: string) {
    return this.conductHaccpService.deleteConductHaccp(id);
  }

  @Delete('delete-all-conduct-haccp')
  async deleteAllConductHaccp(): Promise<{ status: boolean; message: string; data: any }> {
    return this.conductHaccpService.deleteAllConductHaccp();
  }

  @Put('update-conduct-haccp/:haccpId')
  async updateConductHaccp(
    @Param('haccpId') haccpId: string,
    @Body() updateConductHaccpDto: UpdateConductHaccpDto,
  ) {
    return this.conductHaccpService.updateConductHaccp(haccpId, updateConductHaccpDto);
  }

  @Patch('approve-conduct-haccp')
  async approveConductHaccp(@Body() approveConductHaccpDto: ApproveConductHaccpDto) {
    return this.conductHaccpService.approveConductHaccp(approveConductHaccpDto);
  }

  @Patch('disapprove-conduct-haccp')
  async disapproveConductHaccp(@Body() disapproveConductHaccpDto: DisapproveConductHaccpDto) {
    return this.conductHaccpService.disapproveConductHaccp(disapproveConductHaccpDto);
  }
}
