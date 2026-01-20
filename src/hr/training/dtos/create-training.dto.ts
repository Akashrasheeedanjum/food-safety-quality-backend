// TEST/hr/training/dtos/create-training.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateTrainingDto {
  @ApiProperty({ description: 'Department ID', example: '507f1f77bcf86cd799439012' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  companyId: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  createdBy: string;

  @ApiProperty({ example: 'Food Safety Training' })
  @IsString()
  TrainingName: string;

  @ApiProperty({ example: 'Comprehensive training on food safety practices' })
  @IsString()
  Description: string;

  @ApiProperty({ example: 'Pass/Fail based on 80% score' })
  @IsString()
  EvaluationCriteria: string;

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  TrainingMaterial?: any;
}
