import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MRMController } from './mrm.controller';
import { MRMService } from './mrm.service';
import { MRM, MRMSchema } from './schemas/mrm.schema';
import { EmailModule } from '../../email/email.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MRM.name, schema: MRMSchema },
      { name: 'Notification', schema: {} },
      { name: 'Agenda', schema: {} },
      { name: 'Participants', schema: {} },
    ]),
    EmailModule,
  ],
  controllers: [MRMController],
  providers: [MRMService],
})
export class MRMModule {}
