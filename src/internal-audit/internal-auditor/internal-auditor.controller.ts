import { Controller, Post, Get, Delete, Body, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { InternalAuditorService } from './internal-auditor.service';
import { CreateAuditorDto } from './dtos/create-auditor.dto';

@Controller('internal-auditor')
export class InternalAuditorController {
  constructor(private readonly auditorService: InternalAuditorService) {}

  @Post('addAuditor')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'AuditorImage', maxCount: 1 },
      { name: 'AuditorDocument', maxCount: 1 },
      { name: 'ApprovedAuditorLetter', maxCount: 1 },
    ]),
  )
  async addAuditor(@Body() createDto: CreateAuditorDto, @UploadedFiles() files: any) {
    return this.auditorService.addAuditor(createDto, files);
  }

  @Get('readAuditor/:departmentId')
  async readAuditor(@Body('departmentId') departmentId: string) {
    return this.auditorService.readAuditor(departmentId);
  }

  @Delete('deleteAuditor')
  async deleteAuditor(@Body('id') id: string) {
    return this.auditorService.deleteAuditor(id);
  }

  @Delete('deleteAllAuditors')
  async deleteAllAuditors(): Promise<{ status: boolean; message: string; data: any }> {
    return this.auditorService.deleteAllAuditors();
  }
}
