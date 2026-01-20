import { IsString, IsArray, IsEnum, IsOptional, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class QuestionDto {
  @ApiProperty({ description: 'Question ID', required: false })
  @IsOptional()
  @IsString()
  _id?: string;

  @ApiProperty({ description: 'Question type', enum: ['Checkbox', 'Multiplechoice', 'ShortText', 'LongText', 'Time', 'Date', 'Dropdown', 'Multiplechoicegrid', 'Checkboxgrid', 'Linearscale'] })
  @IsEnum(['Checkbox', 'Multiplechoice', 'ShortText', 'LongText', 'Time', 'Date', 'Dropdown', 'Multiplechoicegrid', 'Checkboxgrid', 'Linearscale'])
  questionType: string;

  @ApiProperty({ description: 'Question text' })
  @IsString()
  questionText: string;

  @ApiProperty({ description: 'Options', required: false })
  @IsOptional()
  @IsArray()
  options?: string[];

  @ApiProperty({ description: 'Rows', required: false })
  @IsOptional()
  @IsArray()
  rows?: string[];

  @ApiProperty({ description: 'Columns', required: false })
  @IsOptional()
  @IsArray()
  columns?: string[];

  @ApiProperty({ description: 'Min value', required: false })
  @IsOptional()
  @IsNumber()
  minValue?: number;

  @ApiProperty({ description: 'Max value', required: false })
  @IsOptional()
  @IsNumber()
  maxValue?: number;

  @ApiProperty({ description: 'Required', required: false })
  @IsOptional()
  @IsBoolean()
  Required?: boolean;
}


export class CreateListOfFormsDto {
  @ApiProperty({ description: 'Form name' })
  @IsString()
  FormName: string;

  @ApiProperty({ description: 'Form description' })
  @IsString()
  FormDescription: string;

  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'User department ID' })
  @IsString()
  userDepartmentId: string;

  @ApiProperty({ description: 'Document type', enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'] })
  @IsEnum(['Manuals', 'Procedures', 'SOPs', 'Forms'])
  DocumentType: string;

  @ApiProperty({ description: 'Maintenance frequency' })
  @IsString()
  MaintenanceFrequency: string;

  @ApiProperty({ description: 'Questions', type: [QuestionDto] })
  @IsArray()
  questions: QuestionDto[];

  @ApiProperty({ description: 'Created by' })
  @IsString()
  createdBy: string;
}

export class UpdateListOfFormsDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  _id: string;

  @ApiProperty({ description: 'Updated by' })
  @IsString()
  updatedBy: string;

  @ApiProperty({ description: 'Revision number' })
  @IsNumber()
  RevisionNo: number;

  @ApiProperty({ description: 'Questions', type: [QuestionDto] })
  @IsArray()
  questions: QuestionDto[];
}

export class SendFormDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  _id: string;

  @ApiProperty({ description: 'Send to departments' })
  @IsArray()
  SendToDepartments: string[];
}

export class ReviewFormDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  formId: string;

  @ApiProperty({ description: 'Reviewed by' })
  @IsString()
  reviewedBy: string;
}

export class RejectFormDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  formId: string;

  @ApiProperty({ description: 'Rejected by' })
  @IsString()
  rejectedBy: string;

  @ApiProperty({ description: 'Rejection reason' })
  @IsString()
  reason: string;
}

export class ApproveFormDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  id: string;

  @ApiProperty({ description: 'Approved by' })
  @IsString()
  approvedBy: string;
}

export class DisapproveFormDto {
  @ApiProperty({ description: 'Form ID' })
  @IsString()
  formId: string;

  @ApiProperty({ description: 'Disapproved by' })
  @IsString()
  disapprovedBy: string;

  @ApiProperty({ description: 'Disapproval reason' })
  @IsString()
  reason: string;
}
