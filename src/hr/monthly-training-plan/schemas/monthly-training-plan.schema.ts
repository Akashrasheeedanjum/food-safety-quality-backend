import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MonthlyTrainingPlanDocument = MonthlyTrainingPlan & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class MonthlyTrainingPlan {
  @Prop({ default: false })
  Assigned: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop()
  ActualDate: Date;

  @Prop({ enum: ['Conducted', 'Not Conducted'], default: 'Not Conducted' })
  TrainingResultStatus: string;

  @Prop()
  Date: number;

  @Prop({ required: true })
  Year: string;

  @Prop({ required: true })
  Month: string;

  @Prop({ required: true })
  Time: string;

  @Prop({ required: true })
  DepartmentText: string;

  @Prop({ type: Types.ObjectId, ref: 'Training' })
  Training: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  Trainer: Types.ObjectId;

  @Prop([{ type: Types.ObjectId, ref: 'Employee' }])
  Employee: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'YearlyTrainingPlan' })
  YearlyTrainingPlan: Types.ObjectId;

  @Prop({ required: true })
  Venue: string;

  @Prop({ required: true })
  Duration: string;

  @Prop([String])
  Images: string[];

  @Prop({ enum: ['Internal', 'External'], required: true })
  InternalExternal: string;

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;

  @Prop()
  AssignedBy: string;

  @Prop()
  AssignedDate: Date;
}

export const MonthlyTrainingPlanSchema = SchemaFactory.createForClass(MonthlyTrainingPlan);
