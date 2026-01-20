// TEST/account-creation/company/dtos/create-company.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsNumber } from 'class-validator';

export class CreateCompanyDto {
  @ApiProperty({ example: 'ABC Corporation' })
  @IsString()
  CompanyName: string;

  @ApiProperty({ example: 'ABC' })
  @IsString()
  ShortName: string;

  @ApiProperty({ example: '123 Business St', required: false })
  @IsOptional()
  @IsString()
  Address?: string;

  @ApiProperty({ example: 923001234567, required: false })
  @IsOptional()
  @IsNumber()
  PhoneNo?: number;

  @ApiProperty({ example: 'info@abc.com' })
  @IsEmail()
  Email: string;

  @ApiProperty({ example: 'https://cloudinary.com/logo.png', required: false })
  @IsOptional()
  @IsString()
  CompanyLogo?: string;
}
