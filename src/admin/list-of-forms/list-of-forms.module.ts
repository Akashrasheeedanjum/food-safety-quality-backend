import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ListOfFormsController } from './list-of-forms.controller';
import { ListOfFormsService } from './list-of-forms.service';
import { ListOfForms, ListOfFormsSchema, Question, QuestionSchema } from './schemas/list-of-forms.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ListOfForms.name, schema: ListOfFormsSchema },
      { name: Question.name, schema: QuestionSchema },
    ]),
  ],
  controllers: [ListOfFormsController],
  providers: [ListOfFormsService],
  exports: [MongooseModule],
})
export class ListOfFormsModule {}
