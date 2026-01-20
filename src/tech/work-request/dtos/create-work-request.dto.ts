import { IsString, IsArray, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWorkRequestDto {
  @ApiProperty({ description: 'Machine ID', required: false })
  @IsOptional()
  @IsString()
  MachineId?: string;

  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'User ID' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Area' })
  @IsString()
  Area: string;

  @ApiProperty({ description: 'Priority' })
  @IsString()
  Priority: string;

  @ApiProperty({ description: 'Discipline', type: [String] })
  @IsString()
  Discipline: string;

  @ApiProperty({ description: 'Description' })
  @IsString()
  Description: string;

  @ApiProperty({ description: 'Special instruction' })
  @IsString()
  SpecialInstruction: string;
}

export class RejectWorkRequestDto {
  @ApiProperty({ description: 'Rejection reason' })
  @IsString()
  Reason: string;

  @ApiProperty({ description: 'Priority' })
  @IsString()
  Priority: string;

  @ApiProperty({ description: 'Rejected by user ID' })
  @IsString()
  rejectedBy: string;
}

export class AcceptWorkRequestDto {
  @ApiProperty({ description: 'Job assigned to' })
  @IsString()
  JobAssigned: string;

  @ApiProperty({ description: 'Designation' })
  @IsString()
  Designation: string;

  @ApiProperty({ description: 'Detail of work' })
  @IsString()
  DetailOfWork: string;

  @ApiProperty({ description: 'Priority' })
  @IsString()
  Priority: string;

  @ApiProperty({ description: 'Accepted by user ID' })
  @IsString()
  acceptedBy: string;
}

export class CompleteWorkRequestDto {
  @ApiProperty({ description: 'Completed by user ID' })
  @IsString()
  completedBy: string;
}
