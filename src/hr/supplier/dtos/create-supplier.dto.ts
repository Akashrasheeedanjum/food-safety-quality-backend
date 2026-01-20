// TEST/hr/supplier/dtos/create-supplier.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsDateString, IsEnum } from 'class-validator';

export class CreateSupplierDto {
  @ApiProperty({ description: 'Department ID', example: '507f1f77bcf86cd799439012' })
  @IsString()
  departmentId: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  createdBy: string;

  @ApiProperty({ example: 'ABC Suppliers Ltd' })
  @IsString()
  Name: string;

  @ApiProperty({ example: '123 Business Street' })
  @IsString()
  Address: string;

  @ApiProperty({ example: '03001234567', required: false })
  @IsOptional()
  @IsString()
  PhoneNumber?: string;

  @ApiProperty({ example: 'Jane Smith', required: false })
  @IsOptional()
  @IsString()
  ContactPerson?: string;

  @ApiProperty({ example: 'Raw Materials', required: false })
  @IsOptional()
  @IsString()
  ProductServiceOffered?: string;

  @ApiProperty({ example: '1 Year', enum: ['1 Year', '2 Year', '3 Year'], required: false })
  @IsOptional()
  @IsEnum(['1 Year', '2 Year', '3 Year'])
  DueDate?: string;

  @ApiProperty({ example: 'Low', enum: ['Low', 'Medium', 'High'], required: false })
  @IsOptional()
  @IsEnum(['Low', 'Medium', 'High'])
  RiskCategory?: string;

  @ApiProperty({ example: '2024-01-01' })
  @IsDateString()
  CurrentApprovalDate: string;

  @ApiProperty({ example: '2025-01-01' })
  @IsDateString()
  NextApprovalDate: string;

  @ApiProperty({ example: 923001234568, required: false })
  @IsOptional()
  @IsNumber()
  PhoneNumber2?: number;
}
