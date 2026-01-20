import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { TrainingHooks } from '../hooks/training.hooks';

export type TrainingDocument = Training & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Training {
  @Prop({ unique: true })
  TrainingCode: string;

  @Prop({ required: true })
  TrainingName: string;

  @Prop({ required: true })
  Description: string;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ required: true })
  EvaluationCriteria: string;

  @Prop()
  TrainingMaterial: string;

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;
}

export const TrainingSchema =
  SchemaFactory.createForClass(Training);

// ✅ attach hook
TrainingSchema.pre(
  'save',
  TrainingHooks.generateTrainingCode,
);
