import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MonthlyAuditingPlanController } from './monthly-auditing-plan.controller';
import { MonthlyAuditingPlanService } from './monthly-auditing-plan.service';
import { MonthlyAuditingPlan, MonthlyAuditingPlanSchema } from './schemas/monthly-auditing-plan.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MonthlyAuditingPlan.name, schema: MonthlyAuditingPlanSchema },
      { name: 'YearlyAuditingPlan', schema: {} },
      { name: 'ProcessOwner', schema: {} },
      { name: 'User', schema: {} },
    ]),
  ],
  controllers: [MonthlyAuditingPlanController],
  providers: [MonthlyAuditingPlanService],
})
export class MonthlyAuditingPlanModule {}
