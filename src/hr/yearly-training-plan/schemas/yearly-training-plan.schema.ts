import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type YearlyTrainingPlanDocument = YearlyTrainingPlan & Document;

class TrainingWeek {
  @Prop({ type: Types.ObjectId, ref: 'Training' })
  Training: Types.ObjectId;

  @Prop([{ type: Number, required: true }])
  WeekNumbers: number[];
}

class MonthPlan {
  @Prop({ required: true })
  MonthName: string;

  @Prop([TrainingWeek])
  Trainings: TrainingWeek[];
}

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class YearlyTrainingPlan {
  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ required: true })
  Year: number;

  @Prop([MonthPlan])
  Month: MonthPlan[];

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;
}

export const YearlyTrainingPlanSchema = SchemaFactory.createForClass(YearlyTrainingPlan);
