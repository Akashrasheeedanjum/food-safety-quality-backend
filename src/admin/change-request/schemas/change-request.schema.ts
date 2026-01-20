import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { changeRequestPreSave } from '../hooks/change-request.hook';

export type ChangeRequestDocument = ChangeRequest & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class ChangeRequest {
  @Prop({ unique: true })
  ChangeRequestId: string;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Department', required: true })
  Department: Types.ObjectId;

  @Prop()
  PageNo?: number;

  @Prop()
  ParagraphNo?: number;

  @Prop()
  LineNo?: number;

  @Prop()
  ReasonForChange?: string;

  @Prop({
    enum: ['Pending', 'Reviewed', 'Rejected', 'Approved', 'Disapproved'],
    default: 'Pending',
  })
  Status: string;

  @Prop()
  Reason?: string;

  @Prop()
  CreatedBy: string;

  @Prop({ default: Date.now })
  CreationDate: Date;

  @Prop()
  RejectedBy?: string;

  @Prop()
  RejectionDate?: Date;

  @Prop()
  DisapprovedBy?: string;

  @Prop()
  DisapprovalDate?: Date;

  @Prop()
  ReviewedBy?: string;

  @Prop()
  ReviewDate?: Date;

  @Prop()
  ApprovedBy?: string;

  @Prop()
  ApprovalDate?: Date;

  @Prop({
    type: Types.ObjectId,
    refPath: 'documentModel',
    required: true,
  })
  Document: Types.ObjectId;

  @Prop({ required: true, enum: ['Document', 'UploadDocuments'] })
  documentModel: string;
}

export const ChangeRequestSchema =
  SchemaFactory.createForClass(ChangeRequest);

ChangeRequestSchema.pre('save', changeRequestPreSave);
