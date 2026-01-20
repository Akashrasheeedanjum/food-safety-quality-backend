import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { TeamMemberHooks } from '../hooks/team-member.hooks';

export type TeamMemberDocument = TeamMember & Document;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class TeamMember extends Document {
  @Prop()
  UserId: string;

  @Prop()
  Name: string;

  @Prop()
  Designation: string;

  @Prop()
  Department: string;

  @Prop()
  CreatedBy: string;

  @Prop({ type: Date })
  CreationDate: Date;

  @Prop({ required: true, lowercase: true })
  Email: string;

  @Prop({ default: false })
  isMember: boolean;

  @Prop()
  Education: string;

  @Prop()
  Experience: string;

  @Prop()
  RoleInTeam: string;

  @Prop()
  TrainingsAttended: string;

  @Prop({ type: Date })
  TrainingDate: Date;

  @Prop()
  Document: string;
}

export const TeamMemberSchema =
  SchemaFactory.createForClass(TeamMember);

// ✅ Attach hook
TeamMemberSchema.pre('save', TeamMemberHooks.generateUserId);
