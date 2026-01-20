// TEST/tech/machinery/dtos/create-machinery.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsObject } from 'class-validator';

export class CreateMachineryDto {
  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty()
  @IsString()
  createdBy: string;

  @ApiProperty()
  @IsString()
  machineName: string;

  @ApiProperty()
  @IsString()
  machinaryLocation: string;

  @ApiProperty()
  @IsObject()
  maintenanceFrequency: object;
}
