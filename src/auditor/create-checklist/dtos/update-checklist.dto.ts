import { IsString, IsMongoId, IsArray, ValidateNested, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ChecklistQuestionDto } from './checklist-question.dto';

export class UpdateChecklistDto {
  @IsMongoId()
  _id: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsEnum(['Manuals', 'Procedures', 'SOPs', 'Forms'])
  DocumentType?: string;

  @IsOptional()
  @IsMongoId()
  Department?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChecklistQuestionDto)
  ChecklistQuestions?: ChecklistQuestionDto[];
}
