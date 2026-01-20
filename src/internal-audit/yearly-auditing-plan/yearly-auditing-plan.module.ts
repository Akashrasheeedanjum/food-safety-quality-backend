import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { YearlyAuditingPlanController } from './yearly-auditing-plan.controller';
import { YearlyAuditingPlanService } from './yearly-auditing-plan.service';
import { YearlyAuditingPlan, YearlyAuditingPlanSchema } from './schemas/yearly-auditing-plan.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: YearlyAuditingPlan.name, schema: YearlyAuditingPlanSchema },
    ]),
  ],
  controllers: [YearlyAuditingPlanController],
  providers: [YearlyAuditingPlanService],
})
export class YearlyAuditingPlanModule {}
