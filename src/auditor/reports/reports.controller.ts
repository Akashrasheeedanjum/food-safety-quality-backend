import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dtos/create-report.dto';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post('addReport')
  async addReport(@Body() createDto: CreateReportDto) {
    return this.reportsService.addReport(createDto);
  }

  @Get('readReports/:departmentId')
  async readReports(@Param('departmentId') departmentId: string) {
    return this.reportsService.readReports(departmentId);
  }

  @Get('readReportByAuditId/:auditId/:departmentId')
  async readReportByAuditId(@Param('auditId') auditId: string, @Param('departmentId') departmentId: string) {
    return this.reportsService.readReportByAuditId(auditId, departmentId);
  }

  @Get('readReportById/:reportId')
  async readReportById(@Param('reportId') reportId: string) {
    return this.reportsService.readReportById(reportId);
  }

  @Delete('deleteReport')
  async deleteReport(@Body('id') id: string) {
    return this.reportsService.deleteReport(id);
  }

  @Delete('deleteAllReports')
  async deleteAllReports(): Promise<{ status: boolean; message: string; data: any }> {
    return this.reportsService.deleteAllReports();
  }
}
