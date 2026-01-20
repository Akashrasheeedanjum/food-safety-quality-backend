// TEST/hr/monthly-training-plan/dtos/create-monthly-training-plan.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsArray, IsBoolean, IsOptional, IsEnum, IsDateString } from 'class-validator';

export class CreateMonthlyTrainingPlanDto {
  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty()
  @IsString()
  createdBy: string;

  @ApiProperty()
  @IsString()
  Trainer: string;

  @ApiProperty()
  @IsString()
  Training: string;

  @ApiProperty()
  @IsString()
  Year: string;

  @ApiProperty()
  @IsString()
  Month: string;

  @ApiProperty()
  @IsNumber()
  Date: number;

  @ApiProperty()
  @IsString()
  Time: string;

  @ApiProperty()
  @IsString()
  DepartmentText: string;

  @ApiProperty()
  @IsString()
  Venue: string;

  @ApiProperty()
  @IsString()
  Duration: string;

  @ApiProperty({ enum: ['Internal', 'External'] })
  @IsEnum(['Internal', 'External'])
  InternalExternal: string;
}

export class AssignEmployeeDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  employeeIds: string[];

  @ApiProperty()
  @IsString()
  monthlyId: string;
}

export class UpdateTrainingStatusDto {
  @ApiProperty()
  @IsString()
  EmployeeId: string;

  @ApiProperty()
  @IsString()
  trainingId: string;

  @ApiProperty()
  @IsNumber()
  Marks: number;

  @ApiProperty()
  @IsBoolean()
  IsPass: boolean;

  @ApiProperty()
  @IsBoolean()
  IsPresent: boolean;

  @ApiProperty()
  @IsString()
  Remarks: string;
}

export class UploadImagesDto {
  @ApiProperty()
  @IsString()
  planId: string;

  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  Images: any;
}
