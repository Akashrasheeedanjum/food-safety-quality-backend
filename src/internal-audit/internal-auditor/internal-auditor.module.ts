import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InternalAuditorController } from './internal-auditor.controller';
import { InternalAuditorService } from './internal-auditor.service';
import { CloudinaryModule } from '../../cloudinary/cloudinary.module';
import { EmailModule } from '../../email/email.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'User', schema: {} },
    ]),
    CloudinaryModule,
    EmailModule,
  ],
  controllers: [InternalAuditorController],
  providers: [InternalAuditorService],
})
export class InternalAuditorModule {}
