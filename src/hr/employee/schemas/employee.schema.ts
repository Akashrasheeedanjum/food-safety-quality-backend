import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { EmployeeHooks } from '../hooks/employee.hooks';

export type EmployeeDocument = Employee & Document;

class EmployeeData {
  @Prop({ type: Types.ObjectId, ref: 'Training' })
  Training: Types.ObjectId;

  @Prop({ enum: ['Pending', 'Active'], default: 'Pending' })
  EmployeeResultStatus: string;

  @Prop()
  Marks: number;

  @Prop()
  Remarks: string;

  @Prop({ default: false })
  IsPresent: boolean;

  @Prop({ default: false })
  IsPass: boolean;
}

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Employee {
  @Prop({ type: Types.ObjectId, ref: 'Department' })
  Department: Types.ObjectId;

  @Prop()
  PhoneNumber: number;

  @Prop()
  Qualification: string;

  @Prop()
  CNIC: string;

  @Prop({ type: Types.ObjectId, ref: 'Company' })
  Company: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ default: false })
  Assigned: boolean;

  @Prop({ enum: ['Trained', 'Not Trained'], default: 'Not Trained' })
  TrainingStatus: string;

  @Prop()
  Name: string;

  @Prop({ unique: true })
  UserId: string;

  @Prop()
  Designation: string;

  @Prop()
  DepartmentText: string;

  @Prop()
  Address: string;

  @Prop()
  DateOfBirth: Date;

  @Prop({ type: Object })
  EmployeeCV: any;

  @Prop({ type: Object })
  EmployeeImage: any;

  @Prop([EmployeeData])
  EmployeeData: EmployeeData[];

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;

  @Prop({ required: true, trim: true, lowercase: true })
  Email: string;
}

export const EmployeeSchema =
  SchemaFactory.createForClass(Employee);

// ✅ Attach hooks
EmployeeSchema.pre(
  'save',
  EmployeeHooks.generateEmployeeId,
);
