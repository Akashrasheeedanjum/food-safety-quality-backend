// TEST/hr/supplier/schemas/supplier.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { SupplierHooks } from '../hooks/supplier.hooks';

export type SupplierDocument = Supplier & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Supplier {
  @Prop({ unique: true })
  SupplierCode: string;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ required: true })
  Name: string;

  @Prop({ required: true })
  Address: string;

  @Prop()
  PhoneNumber: string;

  @Prop()
  ContactPerson: string;

  @Prop()
  ProductServiceOffered: string;

  @Prop({ enum: ['1 Year', '2 Year', '3 Year'] })
  DueDate: string;

  @Prop({ enum: ['Pending', 'Approved', 'Disapproved'], default: 'Pending' })
  Status: string;

  @Prop({ enum: ['Low', 'Medium', 'High'] })
  RiskCategory: string;

  @Prop({ required: true })
  CurrentApprovalDate: Date;

  @Prop({ required: true })
  NextApprovalDate: Date;

  @Prop()
  PhoneNumber2: number;

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;

  @Prop()
  ApprovedBy?: string;

  @Prop()
  ApprovalDate?: Date;

  @Prop()
  DisapprovedBy?: string;

  @Prop()
  Reason?: string;

  @Prop()
  DisapprovalDate?: Date;
}

export const SupplierSchema = SchemaFactory.createForClass(Supplier);

SupplierSchema.pre('save', SupplierHooks.generateSupplierCode);
