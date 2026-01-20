import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class ChecklistQuestion extends Document {
  @Prop({ required: true })
  questionText: string;

  @Prop({ 
    enum: ['Yes/No', 'GradingSystem', 'Good/Fair/Poor', 'Safe/AtRisk', 'Pass/Fail', 'Compliant/NonCompliant', 'Conform/MinorNonComform/MajorNonConform/CriticalNonConform/Observation'],
    required: true 
  })
  ComplianceType: string;

  @Prop({ default: false })
  Required: boolean;
}

export const ChecklistQuestionSchema = SchemaFactory.createForClass(ChecklistQuestion);
