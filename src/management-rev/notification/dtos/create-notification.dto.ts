import { IsString, IsArray, IsDateString, IsMongoId, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AgendaDto {
  @IsString()
  Name: string;

  @IsOptional()
  @IsString()
  Description?: string;
}

export class CreateNotificationDto {
  @IsMongoId()
  departmentId: string;

  @IsString()
  Venue: string;

  @IsString()
  MRMNo: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AgendaDto)
  Agendas: AgendaDto[];

  @IsDateString()
  Date: Date;

  @IsString()
  Time: string;

  @IsArray()
  @IsMongoId({ each: true })
  Participants: string[];
}
