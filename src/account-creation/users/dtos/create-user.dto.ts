import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsBoolean, IsNumber, IsArray, IsDateString, MinLength } from 'class-validator';

class UserItemDto {
  @ApiProperty({ description: 'User full name', example: 'John Doe' })
  @IsString()
  Name: string;

  @ApiProperty({ description: 'User email address', example: 'john.doe@company.com' })
  @IsEmail()
  Email: string;

  @ApiProperty({ description: 'Username for login', example: 'johndoe123' })
  @IsString()
  UserName: string;

  @ApiProperty({ description: 'User password (min 7 characters)', example: 'SecurePass123' })
  @IsString()
  @MinLength(7)
  Password: string;

  @ApiProperty({ description: 'User designation', example: 'Manager', required: false })
  @IsOptional()
  @IsString()
  Designation?: string;

  @ApiProperty({ description: 'User role', example: 'Admin', required: false })
  @IsOptional()
  @IsString()
  Role?: string;

  @ApiProperty({ description: 'Phone number', example: 923001234567, required: false })
  @IsOptional()
  @IsNumber()
  PhoneNumber?: number;

  @ApiProperty({ description: 'CNIC (13 digits)', example: 3520212345678, required: false })
  @IsOptional()
  @IsNumber()
  CNIC?: number;

  @ApiProperty({ description: 'User qualification', example: 'MBA', required: false })
  @IsOptional()
  @IsString()
  Qualification?: string;

  @ApiProperty({ description: 'User skills', example: 'Leadership, Management', required: false })
  @IsOptional()
  @IsString()
  Skills?: string;

  @ApiProperty({ description: 'User address', example: '123 Main St, City', required: false })
  @IsOptional()
  @IsString()
  Address?: string;

  @ApiProperty({ description: 'Date of birth', example: '1990-01-15', required: false })
  @IsOptional()
  @IsDateString()
  DateOfBirth?: string;

  @ApiProperty({ description: 'Is employee flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isEmployee?: boolean;

  @ApiProperty({ description: 'Is trainer flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isTrainer?: boolean;

  @ApiProperty({ description: 'Is auditor flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isAuditor?: boolean;

  @ApiProperty({ description: 'Is process owner flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isProcessOwner?: boolean;

  @ApiProperty({ description: 'Is deputy owner flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isDeputyOwner?: boolean;

  @ApiProperty({ description: 'Is member flag', example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isMember?: boolean;
}

export class CreateUserDto {
  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsString()
  companyId: string;

  @ApiProperty({ description: 'Department ID', example: '507f1f77bcf86cd799439012' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'Array of users to create', type: [UserItemDto] })
  @IsArray()
  Users: UserItemDto[];
}
