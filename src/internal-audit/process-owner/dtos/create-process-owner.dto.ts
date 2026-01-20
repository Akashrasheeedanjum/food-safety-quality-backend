import { IsString, IsEnum, IsMongoId, IsBoolean, IsOptional } from 'class-validator';

export class ProcessOwnerUserDto {
  @IsString()
  Name: string;

  @IsString()
  UserName: string;

  @IsString()
  Password: string;

  @IsString()
  Email: string;
}

export class CreateProcessOwnerDto {
  @IsMongoId()
  userId: string;

  @IsMongoId()
  companyId: string;

  @IsMongoId()
  departmentId: string;

  @IsMongoId()
  Department: string;

  @IsString()
  ProcessName: string;

  @IsString()
  Activities: string;

  @IsOptional()
  @IsString()
  CriticalAreas?: string;

  @IsOptional()
  @IsString()
  ShiftBreaks?: string;

  @IsOptional()
  @IsString()
  SpecialInstructions?: string;

  @IsEnum(['High', 'Medium', 'Low'])
  ProcessRiskAssessment: string;

  @IsString()
  Reason: string;

  ProcessOwner: ProcessOwnerUserDto;

  @IsOptional()
  @IsBoolean()
  deputyOwner?: boolean;
}
