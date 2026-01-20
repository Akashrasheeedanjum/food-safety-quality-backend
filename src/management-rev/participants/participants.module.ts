import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ParticipantsController } from './participants.controller';
import { ParticipantsService } from './participants.service';
import { Participants, ParticipantsSchema } from './schemas/participants.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Participants.name, schema: ParticipantsSchema },
    ]),
  ],
  controllers: [ParticipantsController],
  providers: [ParticipantsService],
})
export class ParticipantsModule {}
