import { IsString, IsEmail, IsNumber, IsOptional, IsMongoId } from 'class-validator';

export class UpdateParticipantsDto {
  @IsMongoId()
  id: string;

  @IsOptional()
  @IsString()
  Name?: string;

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

  @IsOptional()
  @IsEmail()
  Email?: string;
}
