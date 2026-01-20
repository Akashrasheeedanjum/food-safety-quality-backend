import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ModuleHooks } from '../hooks/modules.hooks';

export type ModuleDocument = Module & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Module {
  @Prop({ type: Types.ObjectId, ref: 'Company' })
  Company: Types.ObjectId;

  @Prop({ unique: true })
  ModuleId: string;

  @Prop()
  ModuleName: string;

  @Prop({ required: true })
  ShortName: string;
}

export const ModuleSchema = SchemaFactory.createForClass(Module);

// Attach the pre-save hook
ModuleSchema.pre('save', ModuleHooks.generateModuleId);
