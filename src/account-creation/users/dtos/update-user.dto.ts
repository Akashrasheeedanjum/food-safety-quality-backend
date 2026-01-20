// TEST/account-creation/users/dtos/update-user.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsBoolean, IsNumber, IsArray, IsDateString, MinLength } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Name?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEmail()
  Email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  UserName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MinLength(7)
  Password?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Designation?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Role?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  PhoneNumber?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  CNIC?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Qualification?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Skills?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  Address?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  DateOfBirth?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isEmployee?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isTrainer?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isAuditor?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isProcessOwner?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isDeputyOwner?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isMember?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isSuspended?: boolean;
}
