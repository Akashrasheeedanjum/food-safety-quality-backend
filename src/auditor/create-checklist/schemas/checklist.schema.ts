import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ChecklistHooks } from '../hooks/checklist.hooks';

export type ChecklistDocument = Checklist & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Checklist {
  @Prop({ required: true })
  title: string;

  @Prop({ unique: true })
  ChecklistId: string;

  @Prop({ enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'], required: true })
  DocumentType: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department', required: true })
  Department: MongooseSchema.Types.ObjectId;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'ChecklistQuestion' }] })
  ChecklistQuestions: MongooseSchema.Types.ObjectId[];

  @Prop({ default: 0 })
  RevisionNo: number;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department' })
  UserDepartment: MongooseSchema.Types.ObjectId;

  @Prop({ enum: ['Pending', 'Approved', 'Disapproved'], default: 'Pending' })
  Status: string;

  @Prop()
  Reason?: string;

  @Prop()
  CreatedBy: string;

  @Prop({ type: Date, default: Date.now })
  CreationDate: Date;

  @Prop()
  UpdatedBy?: string;

  @Prop({ type: Date })
  UpdationDate?: Date;

  @Prop()
  DisapprovedBy?: string;

  @Prop({ type: Date })
  DisapprovalDate?: Date;

  @Prop()
  ApprovedBy?: string;

  @Prop({ type: Date })
  ApprovalDate?: Date;
}

export const ChecklistSchema = SchemaFactory.createForClass(Checklist);

// ✅ Attach hook like Company example
ChecklistSchema.pre('save', ChecklistHooks.generateChecklistId);
