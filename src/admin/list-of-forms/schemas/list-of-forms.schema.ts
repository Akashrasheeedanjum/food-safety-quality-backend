import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

/* ---------------- QUESTION SCHEMA ---------------- */

@Schema()
export class Question extends Document {
  @Prop({
    required: true,
    enum: [
      'Checkbox',
      'Multiplechoice',
      'ShortText',
      'LongText',
      'Time',
      'Date',
      'Dropdown',
      'Multiplechoicegrid',
      'Checkboxgrid',
      'Linearscale',
    ],
  })
  questionType: string;

  @Prop({ required: true })
  questionText: string;

  @Prop({ type: [String] })
  options?: string[];

  @Prop({ type: [String] })
  rows?: string[];

  @Prop({ type: [String] })
  columns?: string[];

  @Prop()
  minValue?: number;

  @Prop()
  maxValue?: number;

  @Prop({ default: false })
  Required: boolean;
}

export const QuestionSchema = SchemaFactory.createForClass(Question);

/* ---------------- LIST OF FORMS SCHEMA ---------------- */

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class ListOfForms extends Document {
  @Prop({ unique: true })
  FormId: string;

  @Prop({ required: true })
  FormName: string;

  @Prop({ required: true })
  FormDescription: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department', required: true })
  Department: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department' })
  UserDepartment: MongooseSchema.Types.ObjectId;

  @Prop({ required: true, enum: ['Manuals', 'Procedures', 'SOPs', 'Forms'] })
  DocumentType: string;

  @Prop({ required: true })
  MaintenanceFrequency: string;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Question' }] })
  questions: MongooseSchema.Types.ObjectId[];

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Department' }] })
  SendToDepartments: MongooseSchema.Types.ObjectId[];

  @Prop({ default: 0 })
  RevisionNo: number;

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
  UpdatedBy?: string;

  @Prop()
  UpdationDate?: Date;

  @Prop()
  ReviewedBy?: string;

  @Prop()
  ReviewDate?: Date;

  @Prop()
  RejectedBy?: string;

  @Prop()
  RejectionDate?: Date;

  @Prop()
  DisapprovedBy?: string;

  @Prop()
  DisapprovalDate?: Date;

  @Prop()
  ApprovedBy?: string;

  @Prop()
  ApprovalDate?: Date;
}

export const ListOfFormsSchema = SchemaFactory.createForClass(ListOfForms);
