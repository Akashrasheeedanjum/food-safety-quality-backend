import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { CompanyHooks } from '../hooks/company.hooks';

export type CompanyDocument = Company & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Company {
  @Prop({ unique: true })
  CompanyId: string;

  @Prop({ required: true, unique: true })
  CompanyName: string;

  @Prop({ required: true, unique: true })
  ShortName: string;

  @Prop()
  Address: string;

  @Prop()
  PhoneNo: number;

  @Prop({ required: true, lowercase: true, trim: true })
  Email: string;

  @Prop()
  CompanyLogo: string;
}

export const CompanySchema = SchemaFactory.createForClass(Company);

// Attach the pre-save hook from the hooks file
CompanySchema.pre('save', CompanyHooks.generateCompanyId);
