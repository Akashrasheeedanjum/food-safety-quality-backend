import { Controller, Post, Get, Patch, Delete, Param, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { WorkRequestService } from './work-request.service';
import { CreateWorkRequestDto, RejectWorkRequestDto, AcceptWorkRequestDto, CompleteWorkRequestDto } from './dtos/create-work-request.dto';

@ApiTags('Work Request')
@Controller()
export class WorkRequestController {
  constructor(private readonly workRequestService: WorkRequestService) {}

  @Post('createWorkRequest')
  @ApiOperation({ summary: 'Create work request' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('mwrImage'))
  async create(
    @Body() dto: CreateWorkRequestDto,
    @UploadedFile() image: Express.Multer.File,
  ) {
    return this.workRequestService.create(dto, image);
  }

  @Patch('rejectMWR/:id')
  @ApiOperation({ summary: 'Reject work request' })
  async reject(@Param('id') id: string, @Body() dto: RejectWorkRequestDto) {
    return this.workRequestService.reject(id, dto);
  }

  @Patch('acceptMWR/:id')
  @ApiOperation({ summary: 'Accept work request' })
  async accept(@Param('id') id: string, @Body() dto: AcceptWorkRequestDto) {
    return this.workRequestService.accept(id, dto);
  }

  @Patch('completeMWR/:id')
  @ApiOperation({ summary: 'Complete work request' })
  async complete(@Param('id') id: string, @Body() dto: CompleteWorkRequestDto) {
    return this.workRequestService.complete(id, dto);
  }

  @Get('getAllWorkRequests/:departmentId')
  @ApiOperation({ summary: 'Get all work requests by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.workRequestService.findAll(departmentId);
  }

  @Get('getWorkRequestById/:id')
  @ApiOperation({ summary: 'Get work request by ID' })
  async findById(@Param('id') id: string) {
    return this.workRequestService.findById(id);
  }

  @Get('getWorkRequestsByMachineId/:MachineId/:departmentId')
  @ApiOperation({ summary: 'Get work requests by machine ID' })
  async findByMachineId(
    @Param('MachineId') machineId: string,
    @Param('departmentId') departmentId: string,
  ) {
    return this.workRequestService.findByMachineId(machineId, departmentId);
  }

  @Delete('deleteAllWorkRequests')
  @ApiOperation({ summary: 'Delete all work requests' })
  async removeAll() {
    return this.workRequestService.removeAll();
  }

  @Delete('deleteWorkRequestById/:id')
  @ApiOperation({ summary: 'Delete work request by ID' })
  async remove(@Param('id') id: string) {
    return this.workRequestService.remove(id);
  }
}
