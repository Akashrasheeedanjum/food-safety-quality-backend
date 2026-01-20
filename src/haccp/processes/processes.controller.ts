import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { ProcessesService } from './processes.service';
import { CreateProcessesDto } from './dtos/create-processes.dto';
import { UpdateProcessesDto } from './dtos/update-processes.dto';
import { ApproveProcessesDto } from './dtos/approve-processes.dto';
import { DisapproveProcessesDto } from './dtos/disapprove-processes.dto';

@Controller('processes')
export class ProcessesController {
  constructor(private readonly processesService: ProcessesService) {}

  @Post('create-process')
  async createProcess(@Body() createProcessesDto: CreateProcessesDto) {
    return this.processesService.createProcess(createProcessesDto);
  }

  @Get('get-all-processes/:departmentId')
  async getAllProcesses(@Param('departmentId') departmentId: string) {
    return this.processesService.getAllProcesses(departmentId);
  }

  @Get('get-approved-processes/:departmentId')
  async getApprovedProcesses(@Param('departmentId') departmentId: string) {
    return this.processesService.getApprovedProcesses(departmentId);
  }

  @Get('get-process/:processId')
  async getProcess(@Param('processId') processId: string) {
    return this.processesService.getProcess(processId);
  }

  @Get('get-process-detail/:processId')
  async getProcessDetail(@Param('processId') processId: string) {
    return this.processesService.getProcessDetail(processId);
  }

  @Delete('delete-process')
  async deleteProcess(@Body('id') id: string) {
    return this.processesService.deleteProcess(id);
  }

  @Delete('delete-all-processes')
  async deleteAllProcesses(): Promise<{ status: boolean; message: string; data: any }> {
    return this.processesService.deleteAllProcesses();
  }

  @Patch('update-process/:processId')
  async updateProcess(
    @Param('processId') processId: string,
    @Body() updateProcessesDto: UpdateProcessesDto,
  ) {
    return this.processesService.updateProcess(processId, updateProcessesDto);
  }

  @Patch('approve-process')
  async approveProcess(@Body() approveProcessesDto: ApproveProcessesDto) {
    return this.processesService.approveProcess(approveProcessesDto);
  }

  @Patch('disapprove-process')
  async disapproveProcess(@Body() disapproveProcessesDto: DisapproveProcessesDto) {
    return this.processesService.disapproveProcess(disapproveProcessesDto);
  }
}
