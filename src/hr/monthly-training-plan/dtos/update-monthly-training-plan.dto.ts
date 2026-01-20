import { PartialType } from '@nestjs/swagger';
import { CreateMonthlyTrainingPlanDto } from './create-monthly-training-plan.dto';

export class UpdateMonthlyTrainingPlanDto extends PartialType(CreateMonthlyTrainingPlanDto) {}
