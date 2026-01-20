import { IsString, IsOptional, IsMongoId } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateModuleDto {
  @ApiProperty({ description: 'Company ID', example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  Company: string;

  @ApiProperty({ description: 'Module name', example: 'Human Resources', required: false })
  @IsOptional()
  @IsString()
  ModuleName?: string;

  @ApiProperty({ description: 'Module short name', example: 'HR' })
  @IsString()
  ShortName: string;
}
