import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument, Types } from 'mongoose';
import { documentPreSave } from '../hooks/document.hook';

export type DocumentDocument = Document & MongooseDocument;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Document {
  @Prop({ unique: true })
  DocumentId: string;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ required: true })
  DocumentTitle: string;

  @Prop({ type: Types.ObjectId, ref: 'Department', required: true })
  Department: Types.ObjectId;

  @Prop({ required: true, enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'] })
  DocumentType: string;

  @Prop({ default: 0 })
  RevisionNo: number;

  @Prop({ enum: ['Pending', 'Reviewed', 'Rejected', 'Approved', 'Disapproved'], default: 'Pending' })
  Status: string;

  @Prop()
  Reason?: string;

  @Prop()
  CreatedBy: string;

  @Prop({ default: Date.now })
  CreationDate: Date;

  @Prop()
  UpdatedBy?: string;

  @Prop()
  UpdationDate?: Date;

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

  @Prop()
  EditorData?: string;
}

export const DocumentSchema = SchemaFactory.createForClass(Document);

// Attach hook
DocumentSchema.pre('save', documentPreSave);
