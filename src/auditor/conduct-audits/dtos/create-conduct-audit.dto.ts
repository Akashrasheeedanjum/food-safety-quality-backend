import { IsMongoId, IsString, IsArray } from 'class-validator';

export class CreateConductAuditDto {
  @IsMongoId()
  userId: string;

  @IsMongoId()
  Checklist: string;

  @IsArray()
  Answers: any[];

  @IsArray()
  files: any[];
}
