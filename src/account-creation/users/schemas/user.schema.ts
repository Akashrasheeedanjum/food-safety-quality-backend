import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Model } from 'mongoose';
import { UserHooks } from '../hooks/user.hooks';

export type UserDocument = User & Document;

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

export class EmployeeData {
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
export class User {
  @Prop({ type: Types.ObjectId, ref: 'Department' })
  Department: Types.ObjectId;

  @Prop()
  PhoneNumber: number;

  @Prop()
  Qualification: string;

  @Prop()
  CNIC: number;

  @Prop({ type: Types.ObjectId, ref: 'Company' })
  Company: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Department' })
  UserDepartment: Types.ObjectId;

  @Prop({ default: false })
  Assigned: boolean;

  @Prop({ enum: ['Trained', 'Not Trained'], default: 'Not Trained' })
  TrainingStatus: string;

  @Prop({ unique: true })
  UserId: string;

  @Prop()
  Name: string;

  @Prop()
  Skills: string;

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

  @Prop()
  Age: number;

  @Prop()
  Specialities: string;

  @Prop()
  TrainerImage: string;

  @Prop()
  TrainerDocument: string;

  @Prop({ type: Object })
  EmployeeImage: any;

  @Prop([EmployeeData])
  EmployeeData: EmployeeData[];

  @Prop()
  CreatedBy: string;

  @Prop()
  CreationDate: Date;

  @Prop()
  AuditorImage: string;

  @Prop()
  AuditorDocument: string;

  @Prop()
  ApprovedAuditorLetter: string;

  @Prop({ default: false })
  ApprovedInternalAuditor: boolean;

  @Prop()
  Role: string;

  @Prop()
  PhoneNo: number;

  @Prop({ required: true, trim: true, lowercase: true })
  Email: string;

  @Prop({ default: false, required: true })
  isEmployee: boolean;

  @Prop({ default: false, required: true })
  isProcessOwner: boolean;

  @Prop({ default: false, required: true })
  isDeputyOwner: boolean;

  @Prop({ default: false, required: true })
  isAuditor: boolean;

  @Prop({ required: true, default: false })
  isMember: boolean;

  @Prop({ required: true, default: false })
  isTrainer: boolean;

  @Prop({ unique: true, required: true })
  UserName: string;

  @Prop({ required: true, minlength: 7, trim: true })
  Password: string;

  @Prop([TabPermission])
  Tabs: TabPermission[];

  @Prop()
  Education: string;

  @Prop()
  Experience: string;

  @Prop()
  RoleInTeam: string;

  @Prop()
  TrainingsAttended: string;

  @Prop()
  TrainingDate: Date;

  @Prop()
  Document: string;

  @Prop({ required: true, default: false })
  isSuspended: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Attach the pre-save hook from hooks file
UserSchema.pre('save', UserHooks.generateUserId);
