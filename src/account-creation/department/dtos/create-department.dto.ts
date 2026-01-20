// TEST/account-creation/department/dtos/create-department.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class TabDto {
  @ApiProperty({ example: 'Dashboard', required: false })
  @IsOptional()
  @IsString()
  Tab?: string;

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

class DepartmentItemDto {
  @ApiProperty({ example: 'Human Resources' })
  @IsString()
  DepartmentName: string;

  @ApiProperty({ example: 'HR' })
  @IsString()
  ShortName: string;

  @ApiProperty({ type: [TabDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TabDto)
  Tabs?: TabDto[];
}

export class CreateDepartmentDto {
  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  Company: string;

  @ApiProperty({ description: 'Array of departments to create', type: [DepartmentItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepartmentItemDto)
  Departments: DepartmentItemDto[];
}
