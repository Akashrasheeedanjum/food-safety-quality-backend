import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Model } from 'mongoose';
import { DepartmentHooks } from '../hooks/department.hooks';

export type DepartmentDocument = Department & Document;

export class TabPermission {
  @Prop()
  Tab: string;

  @Prop({ default: false })
  Creation: boolean;

  @Prop({ default: false })
  Approval: boolean;

  @Prop({ default: false })
  Review: boolean;

  @Prop({ default: false })
  Edit: boolean;

  @Prop({ default: false })
  Authority: boolean;
}

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Department {
  @Prop({ type: Types.ObjectId, ref: 'Company' })
  Company: Types.ObjectId;

  @Prop({ unique: true })
  DepartmentId: string;

  @Prop()
  DepartmentName: string;

  @Prop({ required: true })
  ShortName: string;

  @Prop([TabPermission])
  Tabs: TabPermission[];
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);

// Attach the pre-save hook from hooks file
DepartmentSchema.pre('save', DepartmentHooks.generateDepartmentId);
