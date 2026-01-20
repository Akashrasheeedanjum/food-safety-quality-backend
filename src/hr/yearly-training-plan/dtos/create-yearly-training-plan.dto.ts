// TEST/hr/yearly-training-plan/dtos/create-yearly-training-plan.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class TrainingDto {
  @ApiProperty()
  @IsString()
  Training: string;

  @ApiProperty({ type: [Number] })
  @IsArray()
  WeekNumbers: number[];
}

class MonthDto {
  @ApiProperty()
  @IsString()
  MonthName: string;

  @ApiProperty({ type: [TrainingDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TrainingDto)
  Trainings: TrainingDto[];
}

export class CreateYearlyTrainingPlanDto {
  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty()
  @IsString()
  createdBy: string;

  @ApiProperty()
  @IsNumber()
  Year: number;

  @ApiProperty({ type: [MonthDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MonthDto)
  Month: MonthDto[];
}
