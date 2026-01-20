import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { MRMService } from './mrm.service';
import { CreateMRMDto } from './dtos/create-mrm.dto';

@Controller('mrm')
export class MRMController {
  constructor(private readonly mrmService: MRMService) {}

  @Post('create-mrm')
  async createMRM(@Body() createDto: CreateMRMDto) {
    return this.mrmService.createMRM(createDto);
  }

  @Get('get-all-mrms/:departmentId')
  async getAllMRMs(@Param('departmentId') departmentId: string) {
    return this.mrmService.getAllMRMs(departmentId);
  }

  @Get('get-mrmbyId/:mrmId')
  async getMRMById(@Param('mrmId') mrmId: string) {
    return this.mrmService.getMRMById(mrmId);
  }

  @Delete('delete-mrm')
  async deleteMRM(@Body('id') id: string) {
    return this.mrmService.deleteMRM(id);
  }

  @Delete('delete-all-mrms')
  async deleteAllMRMs(): Promise<{ status: boolean; message: string; data: any }> {
    return this.mrmService.deleteAllMRMs();
  }
}
