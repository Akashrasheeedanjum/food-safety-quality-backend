import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePreventiveMaintenanceDto {
  @ApiProperty({ description: 'Machine ID' })
  @IsString()
  machineId: string;

  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'User ID' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Date type', example: 'Daily' })
  @IsString()
  dateType: string;

  @ApiProperty({ description: 'Nature of fault' })
  @IsString()
  natureOfFault: string;

  @ApiProperty({ description: 'Root cause' })
  @IsString()
  rootCause: string;

  @ApiProperty({ description: 'Detail of work' })
  @IsString()
  detailOfWork: string;

  @ApiProperty({ description: 'Replacement' })
  @IsString()
  replacement: string;

  @ApiProperty({ description: 'Generate certificate', required: false })
  @IsOptional()
  @IsString()
  generateCertificate?: string;

  @ApiProperty({ description: 'Submit by', required: false })
  @IsOptional()
  @IsString()
  submitBy?: string;
}
