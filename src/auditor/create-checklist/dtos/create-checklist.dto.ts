import { IsString, IsMongoId, IsArray, ValidateNested, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ChecklistQuestionDto } from './checklist-question.dto';

export class CreateChecklistDto {
  @IsString()
  title: string;

  @IsEnum(['Manuals', 'Procedures', 'SOPs', 'Forms'])
  DocumentType: string;

  @IsMongoId()
  Department: string;

  @IsMongoId()
  departmentId: string;

  @IsString()
  createdBy: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChecklistQuestionDto)
  ChecklistQuestions: ChecklistQuestionDto[];
}
