import { IsString, IsEmail, IsNumber, IsOptional, IsMongoId } from 'class-validator';

export class CreateParticipantsDto {
  @IsMongoId()
  departmentId: string;

  @IsString()
  Name: string;

  @IsOptional()
  @IsString()
  Designation?: string;

  @IsOptional()
  @IsString()
  Department?: string;

  @IsOptional()
  @IsString()
  RoleInTeam?: string;

  @IsOptional()
  @IsNumber()
  ContactNo?: number;

  @IsEmail()
  Email: string;

  @IsOptional()
  @IsString()
  CreatedBy?: string;
}
