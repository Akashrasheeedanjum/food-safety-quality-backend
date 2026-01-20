import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ProcessesHooks } from '../hooks/processes.hooks';

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Processes extends Document {
  @Prop({ unique: true })
  DocumentId: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department', required: true })
  UserDepartment: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department', required: true })
  Department: MongooseSchema.Types.ObjectId;

  @Prop()
  ProcessName?: string;

  @Prop({ required: true, enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'] })
  DocumentType: string;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'ProcessDetail' }] })
  ProcessDetails: MongooseSchema.Types.ObjectId[];

  @Prop({ default: 0 })
  RevisionNo: number;

  @Prop({ enum: ['Pending', 'Approved', 'Disapproved'], default: 'Pending' })
  Status: string;

  @Prop() Reason?: string;
  @Prop() CreatedBy?: string;
  @Prop() CreationDate?: Date;
  @Prop() UpdatedBy?: string;
  @Prop() UpdationDate?: Date;
  @Prop() ApprovedBy?: string;
  @Prop() ApprovalDate?: Date;
  @Prop() DisapprovedBy?: string;
  @Prop() DisapprovalDate?: Date;
}

export const ProcessesSchema = SchemaFactory.createForClass(Processes);

/* 🔗 attach hook */
ProcessesSchema.pre('save', ProcessesHooks.generateDocumentId);
