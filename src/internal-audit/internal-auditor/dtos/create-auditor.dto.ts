import { IsString, IsEmail, IsBoolean, IsOptional, IsMongoId } from 'class-validator';

export class CreateAuditorDto {
  @IsMongoId()
  userId: string;

  @IsMongoId()
  companyId: string;

  @IsMongoId()
  departmentId: string;

  @IsString()
  Name: string;

  @IsString()
  UserName: string;

  @IsString()
  Password: string;

  @IsEmail()
  Email: string;

  @IsOptional()
  @IsString()
  ContactNo?: string;

  @IsOptional()
  @IsBoolean()
  ApprovedInternalAuditor?: boolean;

  @IsOptional()
  AuditorImage?: any;

  @IsOptional()
  AuditorDocument?: any;

  @IsOptional()
  ApprovedAuditorLetter?: any;
}
