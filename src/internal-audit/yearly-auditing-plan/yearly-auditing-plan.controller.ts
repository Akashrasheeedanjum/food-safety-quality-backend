import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { YearlyAuditingPlanService } from './yearly-auditing-plan.service';
import { CreateYearlyPlanDto } from './dtos/create-yearly-plan.dto';

@Controller('yearly-audit-plan')
export class YearlyAuditingPlanController {
  constructor(private readonly yearlyPlanService: YearlyAuditingPlanService) {}

  @Post('addYearlyAuditPlan')
  async addYearlyAuditPlan(@Body() createDto: CreateYearlyPlanDto) {
    return this.yearlyPlanService.addYearlyAuditPlan(createDto);
  }

  @Post('editYearlyAuditPlan')
  async editYearlyAuditPlan(@Body() updateDto: any) {
    return this.yearlyPlanService.editYearlyAuditPlan(updateDto);
  }

  @Get('readYearlyAuditPlan/:departmentId')
  async readYearlyAuditPlan(@Param('departmentId') departmentId: string) {
    return this.yearlyPlanService.readYearlyAuditPlan(departmentId);
  }

  @Get('readYearlyAuditPlanById/:planId')
  async readYearlyAuditPlanById(@Param('planId') planId: string) {
    return this.yearlyPlanService.readYearlyAuditPlanById(planId);
  }

  @Delete('deleteYearlyAuditPlan/:planId')
  async deleteYearlyAuditPlan(@Param('planId') planId: string) {
    return this.yearlyPlanService.deleteYearlyAuditPlan(planId);
  }

  @Delete('deleteAllYearlyAuditPlans')
  async deleteAllYearlyAuditPlans(): Promise<{ status: boolean; message: string; data: any }> {
    return this.yearlyPlanService.deleteAllYearlyAuditPlans();
  }
}
