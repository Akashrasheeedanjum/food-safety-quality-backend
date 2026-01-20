import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateChecklistController } from './create-checklist.controller';
import { CreateChecklistService } from './create-checklist.service';
import { Checklist, ChecklistSchema } from './schemas/checklist.schema';
import { ChecklistQuestion, ChecklistQuestionSchema } from './schemas/checklist-question.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Checklist.name, schema: ChecklistSchema },
      { name: ChecklistQuestion.name, schema: ChecklistQuestionSchema },
    ]),
  ],
  controllers: [CreateChecklistController],
  providers: [CreateChecklistService],
})
export class CreateChecklistModule {}
