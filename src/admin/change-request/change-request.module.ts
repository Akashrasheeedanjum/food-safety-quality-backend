import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChangeRequestController } from './change-request.controller';
import { ChangeRequestService } from './change-request.service';
import { ChangeRequest, ChangeRequestSchema } from './schemas/change-request.schema';
import { Document, DocumentSchema } from '../document/schemas/document.schema';
import { UploadDocuments, UploadDocumentsSchema } from '../upload-documents/schemas/upload-documents.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ChangeRequest.name, schema: ChangeRequestSchema },
      { name: 'Document', schema: DocumentSchema },
      { name: 'UploadDocuments', schema: UploadDocumentsSchema },
    ]),
  ],
  controllers: [ChangeRequestController],
  providers: [ChangeRequestService],
})
export class ChangeRequestModule {}
