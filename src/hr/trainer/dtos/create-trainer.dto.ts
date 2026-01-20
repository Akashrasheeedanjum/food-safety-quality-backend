// TEST/hr/trainer/dtos/create-trainer.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsArray, ValidateNested, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

class TabDto {
  @ApiProperty({ example: 'Dashboard' })
  @IsString()
  Tab: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  Creation?: boolean;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  Approval?: boolean;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  Review?: boolean;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  Edit?: boolean;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  Authority?: boolean;
}

export class CreateTrainerDto {
  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  companyId: string;

  @ApiProperty({ description: 'Department ID', example: '507f1f77bcf86cd799439012' })
  @IsString()
  departmentId: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  createdBy: string;

  @ApiProperty({ example: 'John Trainer' })
  @IsString()
  Name: string;

  @ApiProperty({ example: 'johntrainer' })
  @IsString()
  UserName: string;

  @ApiProperty({ example: 'trainer@example.com' })
  @IsEmail()
  Email: string;

  @ApiProperty({ example: 'SecurePass123' })
  @IsString()
  @MinLength(7)
  Password: string;

  @ApiProperty({ example: 'Senior Trainer', required: false })
  @IsOptional()
  @IsString()
  Designation?: string;

  @ApiProperty({ example: 'Training Specialist', required: false })
  @IsOptional()
  @IsString()
  Role?: string;

  @ApiProperty({ example: 923001234567, required: false })
  @IsOptional()
  PhoneNo?: number;

  @ApiProperty({ example: 'MBA in Education', required: false })
  @IsOptional()
  @IsString()
  Education?: string;

  @ApiProperty({ example: '10 years', required: false })
  @IsOptional()
  @IsString()
  Experience?: string;

  @ApiProperty({ example: 'Food Safety, HACCP', required: false })
  @IsOptional()
  @IsString()
  Specialities?: string;

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  TrainerImage?: any;

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  TrainerDocument?: any;

  @ApiProperty({ type: [TabDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TabDto)
  Tabs?: TabDto[];
}

export class AssignTabsDto {
  @ApiProperty({ type: [TabDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TabDto)
  Tabs: TabDto[];
}
