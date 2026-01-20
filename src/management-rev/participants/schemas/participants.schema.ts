import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ParticipantsHooks } from '../hooks/participants.hooks';

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Participants extends Document {
  @Prop()
  Name: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Department' })
  UserDepartment: MongooseSchema.Types.ObjectId;

  @Prop({ unique: true })
  ParticipantId: string;

  @Prop()
  Designation: string;

  @Prop()
  Department: string;

  @Prop()
  RoleInTeam: string;

  @Prop()
  ContactNo: number;

  @Prop({ unique: true, required: true, lowercase: true })
  Email: string;

  @Prop()
  CreatedBy: string;

  @Prop({ type: Date })
  CreationDate: Date;

  @Prop()
  UpdatedBy: string;

  @Prop({ type: Date })
  UpdationDate: Date;
}

export const ParticipantsSchema = SchemaFactory.createForClass(Participants);

// Attach the hook
ParticipantsSchema.pre('save', ParticipantsHooks.generateParticipantId);
