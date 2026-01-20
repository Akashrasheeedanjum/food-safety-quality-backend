// TEST/hr/yearly-training-plan/yearly-training-plan.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { YearlyTrainingPlanController } from './yearly-training-plan.controller';
import { YearlyTrainingPlanService } from './yearly-training-plan.service';
import { YearlyTrainingPlan, YearlyTrainingPlanSchema } from './schemas/yearly-training-plan.schema';
import { Department, DepartmentSchema } from '../../account-creation/department/schemas/department.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: YearlyTrainingPlan.name, schema: YearlyTrainingPlanSchema },
      { name: Department.name, schema: DepartmentSchema },
    ]),
  ],
  controllers: [YearlyTrainingPlanController],
  providers: [YearlyTrainingPlanService],
  exports: [YearlyTrainingPlanService],
})
export class YearlyTrainingPlanModule {}
