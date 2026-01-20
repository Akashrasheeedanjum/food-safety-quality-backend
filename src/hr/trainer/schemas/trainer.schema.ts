// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document, Types } from 'mongoose';

// export type TrainerDocument = Trainer & Document;

// @Schema({ timestamps: true })
// export class Trainer {
//   @Prop({ required: true, unique: true })
//   TrainerID: string;

//   @Prop({ required: true })
//   Name: string;

//   @Prop({ required: true, unique: true })
//   UserName: string;

//   @Prop({ required: true, unique: true })
//   Email: string;

//   @Prop({ required: true })
//   Password: string;

//   @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
//   Company: Types.ObjectId;

//   @Prop({ type: Types.ObjectId, ref: 'Department', required: true })
//   Department: Types.ObjectId;

//   @Prop({ type: Types.ObjectId, ref: 'Department', required: true })
//   UserDepartment: Types.ObjectId;

//   @Prop({ default: true })
//   isTrainer: boolean;

//   @Prop()
//   TrainerImage: string;

//   @Prop()
//   TrainerDocument: string;

//   @Prop([{
//     TabName: String,
//     TabAccess: Boolean
//   }])
//   Tabs: Array<{
//     TabName: string;
//     TabAccess: boolean;
//   }>;

//   @Prop({ required: true })
//   CreatedBy: string;

//   @Prop({ default: Date.now })
//   CreationDate: Date;
// }

// const TrainerSchema = SchemaFactory.createForClass(Trainer);

// TrainerSchema.pre('save', async function (next) {
//   if (this.isNew) {
//     const count = await this.constructor.countDocuments();
//     this.TrainerID = `TR${String(count + 1).padStart(3, '0')}`;
//   }
//   next();
// });

// export { TrainerSchema };
