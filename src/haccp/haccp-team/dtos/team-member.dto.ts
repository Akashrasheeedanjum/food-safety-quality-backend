import { IsString, IsEmail, IsOptional, IsDateString, IsBoolean } from 'class-validator';

export class TeamMemberDto {
  @IsOptional()
  @IsString()
  _id?: string;

  @IsString()
  Name: string;

  @IsString()
  Designation: string;

  @IsString()
  Department: string;

  @IsEmail()
  Email: string;

  @IsOptional()
  @IsString()
  Education?: string;

  @IsOptional()
  @IsString()
  Experience?: string;

  @IsOptional()
  @IsString()
  RoleInTeam?: string;

  @IsOptional()
  @IsString()
  TrainingsAttended?: string;

  @IsOptional()
  @IsDateString()
  TrainingDate?: Date;

  @IsOptional()
  @IsString()
  Document?: string;
}
