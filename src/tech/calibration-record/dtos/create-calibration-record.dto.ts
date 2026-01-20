import { IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCalibrationRecordDto {
  @ApiProperty({ description: 'Equipment ID' })
  @IsString()
  equipmentId: string;

  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'Company ID' })
  @IsString()
  companyId: string;

  @ApiProperty({ description: 'User ID' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Last calibration date' })
  @IsString()
  lastDate: string;

  @ApiProperty({ description: 'Next calibration date' })
  @IsString()
  nextDate: string;

  @ApiProperty({ description: 'Date type' })
  @IsString()
  dateType: string;

  @ApiProperty({ description: 'Calibration type', enum: ['Internal', 'External'] })
  @IsEnum(['Internal', 'External'])
  callibrationType: string;

  @ApiProperty({ description: 'CR number' })
  @IsString()
  CR: string;

  @ApiProperty({ description: 'Comment' })
  @IsString()
  comment: string;

  @ApiProperty({ description: 'First reading' })
  @IsNumber()
  firstReading: number;

  @ApiProperty({ description: 'Second reading' })
  @IsNumber()
  secondReading: number;

  @ApiProperty({ description: 'Third reading' })
  @IsNumber()
  thirdReading: number;

  @ApiProperty({ description: 'Company name for external calibration', required: false })
  @IsOptional()
  @IsString()
  companyName?: string;

  @ApiProperty({ description: 'Master reference for external calibration', required: false })
  @IsOptional()
  @IsString()
  masterReference?: string;
}
