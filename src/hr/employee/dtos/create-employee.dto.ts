// TEST/hr/employee/dtos/create-employee.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsNumber, IsDateString, IsArray } from 'class-validator';

export class CreateEmployeeDto {
  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  companyId: string;

  @ApiProperty({ description: 'Department ID', example: '507f1f77bcf86cd799439012' })
  @IsString()
  departmentId: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  Name: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  Email: string;

  @ApiProperty({ example: '3520212345678', required: false })
  @IsOptional()
  CNIC?: string | string[];

  @ApiProperty({ example: 923001234567, required: false })
  @IsOptional()
  @IsNumber()
  PhoneNumber?: number;

  @ApiProperty({ example: 'MBA', required: false })
  @IsOptional()
  @IsString()
  Qualification?: string;

  @ApiProperty({ example: 'Manager', required: false })
  @IsOptional()
  @IsString()
  Designation?: string;

  @ApiProperty({ example: 'HR', required: false })
  @IsOptional()
  @IsString()
  Department?: string;

  @ApiProperty({ example: '123 Main St', required: false })
  @IsOptional()
  @IsString()
  Address?: string;

  @ApiProperty({ example: '1990-01-15', required: false })
  @IsOptional()
  @IsDateString()
  DateOfBirth?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  EmployeeImage?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  EmployeeCV?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  CreatedBy?: string;
}
