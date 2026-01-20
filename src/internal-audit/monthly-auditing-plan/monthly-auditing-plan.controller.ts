import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { MonthlyAuditingPlanService } from './monthly-auditing-plan.service';
import { CreateMonthlyPlanDto } from './dtos/create-monthly-plan.dto';

@Controller('monthly-audit-plan')
export class MonthlyAuditingPlanController {
  constructor(private readonly monthlyPlanService: MonthlyAuditingPlanService) {}

  @Post('addMonthlyAuditingPlan')
  async addMonthlyAuditingPlan(@Body() createDto: CreateMonthlyPlanDto) {
    return this.monthlyPlanService.addMonthlyAuditingPlan(createDto);
  }

  @Get('readMonthlyAuditPlan/:departmentId')
  async readMonthlyAuditPlan(@Param('departmentId') departmentId: string) {
    return this.monthlyPlanService.readMonthlyAuditPlan(departmentId);
  }

  @Get('readMonthlyAuditPlanById/:planId')
  async readMonthlyAuditPlanById(@Param('planId') planId: string) {
    return this.monthlyPlanService.readMonthlyAuditPlanById(planId);
  }

  @Delete('deleteMonthlyPlan')
  async deleteMonthlyPlan(@Body('id') id: string) {
    return this.monthlyPlanService.deleteMonthlyPlan(id);
  }
}
