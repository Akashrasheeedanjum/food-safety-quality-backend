import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { ProcessOwnerService } from './process-owner.service';
import { CreateProcessOwnerDto } from './dtos/create-process-owner.dto';

@Controller('process-owner')
export class ProcessOwnerController {
  constructor(private readonly processOwnerService: ProcessOwnerService) {}

  @Post('addProcess')
  async addProcess(@Body() createDto: CreateProcessOwnerDto) {
    return this.processOwnerService.addProcess(createDto);
  }

  @Get('readProcess/:departmentId')
  async readProcess(@Param('departmentId') departmentId: string) {
    return this.processOwnerService.readProcess(departmentId);
  }

  @Delete('deleteProcess/:processId')
  async deleteProcess(@Param('processId') processId: string) {
    return this.processOwnerService.deleteProcess(processId);
  }

  @Delete('deleteAllProcesses')
  async deleteAllProcesses(): Promise<{ status: boolean; message: string; data: any }> {
    return this.processOwnerService.deleteAllProcesses();
  }
}
