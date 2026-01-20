import { PartialType } from '@nestjs/swagger';
import { CreateYearlyTrainingPlanDto } from './create-yearly-training-plan.dto';

export class UpdateYearlyTrainingPlanDto extends PartialType(CreateYearlyTrainingPlanDto) {}
