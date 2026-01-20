import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Agenda extends Document {
  @Prop({ required: true })
  Name: string;

  @Prop()
  Description: string;
}

export const AgendaSchema = SchemaFactory.createForClass(Agenda);
