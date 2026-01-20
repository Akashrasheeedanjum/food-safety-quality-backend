import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ProcessOwnerHooks } from '../hooks/process-owner.hooks';

export type ProcessOwnerDocument = ProcessOwner & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class ProcessOwner extends Document {
  @Prop()
  ProcessCode: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department' })
  UserDepartment: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department' })
  Department: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  ProcessName: string;

  @Prop({ required: true })
  Activities: string;

  @Prop()
  CriticalAreas: string;

  @Prop()
  ShiftBreaks: string;

  @Prop()
  SpecialInstructions: string;

  @Prop({ enum: ['High', 'Medium', 'Low'], required: true })
  ProcessRiskAssessment: string;

  @Prop({ required: true })
  Reason: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  ProcessOwner: MongooseSchema.Types.ObjectId;

  @Prop()
  CreatedBy: string;

  @Prop({ type: Date })
  CreationDate: Date;
}

export const ProcessOwnerSchema = SchemaFactory.createForClass(ProcessOwner);

// ✅ Attach hook
ProcessOwnerSchema.pre('save', ProcessOwnerHooks.generateProcessCode);
