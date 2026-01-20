import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDocumentDto {
  @ApiProperty({ description: 'Department ID' })
  @IsString()
  departmentId: string;

  @ApiProperty({ description: 'User department ID' })
  @IsString()
  userDepartmentId: string;

  @ApiProperty({ description: 'Document title' })
  @IsString()
  DocumentTitle: string;

  @ApiProperty({ description: 'Document type', enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'] })
  @IsEnum(['Manuals', 'Procedures', 'SOPs', 'Forms'])
  DocumentType: string;

  @ApiProperty({ description: 'Created by' })
  @IsString()
  createdBy: string;

  @ApiProperty({ description: 'Editor data', required: false })
  @IsOptional()
  @IsString()
  EditorData?: string;
}

export class UpdateDocumentDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  _id: string;

  @ApiProperty({ description: 'Updated by' })
  @IsString()
  updatedBy: string;

  @ApiProperty({ description: 'Revision number' })
  @IsNumber()
  RevisionNo: number;

  @ApiProperty({ description: 'Editor data', required: false })
  @IsOptional()
  @IsString()
  EditorData?: string;
}

export class ReviewDocumentDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Reviewed by' })
  @IsString()
  reviewedBy: string;
}

export class RejectDocumentDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Rejected by' })
  @IsString()
  rejectedBy: string;

  @ApiProperty({ description: 'Rejection reason' })
  @IsString()
  reason: string;
}

export class ApproveDocumentDto {
  @ApiProperty({ description: 'Document ID' })
  @IsString()
  documentId: string;

  @ApiProperty({ description: 'Approved by' })
  @IsString()
  approvedBy: string;
}

export class DisapproveDocumentDto {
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
