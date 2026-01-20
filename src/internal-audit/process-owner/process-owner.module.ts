import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProcessOwnerController } from './process-owner.controller';
import { ProcessOwnerService } from './process-owner.service';
import { ProcessOwner, ProcessOwnerSchema } from './schemas/process-owner.schema';
import { EmailModule } from '../../email/email.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ProcessOwner.name, schema: ProcessOwnerSchema },
      { name: 'User', schema: {} },
    ]),
    EmailModule,
  ],
  controllers: [ProcessOwnerController],
  providers: [ProcessOwnerService],
})
export class ProcessOwnerModule {}
