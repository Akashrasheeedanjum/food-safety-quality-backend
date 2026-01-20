import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateChangeRequestDto {
  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'User department ID' })
  @IsString()
  userDepartmentId: string;

  @ApiProperty({ description: 'Created by' })
  @IsString()
  createdBy: string;

  @ApiProperty({ description: 'Page number', required: false })
  @IsOptional()
  @IsNumber()
  PageNo?: number;

  @ApiProperty({ description: 'Paragraph number', required: false })
  @IsOptional()
  @IsNumber()
  ParagraphNo?: number;

  @ApiProperty({ description: 'Line number', required: false })
  @IsOptional()
  @IsNumber()
  LineNo?: number;

  @ApiProperty({ description: 'Reason for change', required: false })
  @IsOptional()
  @IsString()
  ReasonForChange?: string;

  @ApiProperty({ description: 'Document ID' })
  @IsString()
  Document: string;

  @ApiProperty({ description: 'Document model type', enum: ['Document', 'UploadDocuments'] })
  @IsEnum(['Document', 'UploadDocuments'])
  documentModel: string;
}

export class ReviewChangeRequestDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Reviewed by' })
  @IsString()
  reviewBy: string;
}

export class RejectChangeRequestDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Rejected by' })
  @IsString()
  rejectBy: string;

  @ApiProperty({ description: 'Rejection reason' })
  @IsString()
  reason: string;
}

export class ApproveChangeRequestDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Approved by' })
  @IsString()
  approveBy: string;
}

export class DisapproveChangeRequestDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Disapproved by' })
  @IsString()
  disapprovedBy: string;

  @ApiProperty({ description: 'Disapproval reason' })
  @IsString()
  reason: string;
}
