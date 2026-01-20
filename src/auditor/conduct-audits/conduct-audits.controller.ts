import { Controller, Post, Get, Delete, Body, Param, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ConductAuditsService } from './conduct-audits.service';
import { CreateConductAuditDto } from './dtos/create-conduct-audit.dto';

@Controller('conduct-audits')
export class ConductAuditsController {
  constructor(private readonly conductAuditsService: ConductAuditsService) {}

  @Post('addConductAudit')
  @UseInterceptors(FilesInterceptor('files', 100))
  async addConductAudit(@Body() body: any, @UploadedFiles() files: Express.Multer.File[]) {
    const createDto: CreateConductAuditDto = {
      userId: body.userId,
      Checklist: body.Checklist,
      Answers: JSON.parse(body.Answers),
      files: files || [],
    };
    return this.conductAuditsService.addConductAudit(createDto);
  }

  @Get('readConductAudits/:departmentId')
  async readConductAudits(@Param('departmentId') departmentId: string) {
    return this.conductAuditsService.readConductAudits(departmentId);
  }

  @Get('get-conduct-audits-by-ChecklistId/:ChecklistId/:departmentId')
  async getConductAuditsByChecklistId(@Param('ChecklistId') checklistId: string, @Param('departmentId') departmentId: string) {
    return this.conductAuditsService.getConductAuditsByChecklistId(checklistId, departmentId);
  }

  @Get('get-conduct-audit-by-auditId/:auditId')
  async getConductAuditByAuditId(@Param('auditId') auditId: string) {
    return this.conductAuditsService.getConductAuditByAuditId(auditId);
  }

  @Delete('deleteConductAudit')
  async deleteConductAudit(@Body('id') id: string) {
    return this.conductAuditsService.deleteConductAudit(id);
  }

  @Delete('deleteAllConductAudits')
  async deleteAllConductAudits(): Promise<{ status: boolean; message: string; data: any }> {
    return this.conductAuditsService.deleteAllConductAudits();
  }
}
