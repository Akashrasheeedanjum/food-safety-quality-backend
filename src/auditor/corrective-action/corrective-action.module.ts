import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CorrectiveActionController } from './corrective-action.controller';
import { CorrectiveActionService } from './corrective-action.service';
import { CorrectiveAction, CorrectiveActionSchema } from './schemas/corrective-action.schema';
import { CloudinaryModule } from '../../cloudinary/cloudinary.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CorrectiveAction.name, schema: CorrectiveActionSchema },
      { name: 'Reports', schema: {} },
      { name: 'ConductAudits', schema: {} },
      { name: 'Checklist', schema: {} },
      { name: 'User', schema: {} },
    ]),
    CloudinaryModule,
  ],
  controllers: [CorrectiveActionController],
  providers: [CorrectiveActionService],
})
export class CorrectiveActionModule {}
