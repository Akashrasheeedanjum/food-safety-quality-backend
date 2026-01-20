import { Controller, Post, Get, Patch, Put, Param, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { UploadDocumentsService } from './upload-documents.service';
import { CreateUploadDocumentsDto, ReviewUploadedDocumentDto, RejectUploadedDocumentDto, ApproveUploadedDocumentDto, DisapproveUploadedDocumentDto, CommentDocumentDto, ReplaceDocumentDto } from './dtos/create-upload-documents.dto';

@ApiTags('Upload Documents')
@Controller()
export class UploadDocumentsController {
  constructor(private readonly uploadDocumentsService: UploadDocumentsService) {}

  @Post('uploadDocument')
  @ApiOperation({ summary: 'Upload document' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async create(
    @Body() dto: CreateUploadDocumentsDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.uploadDocumentsService.create(dto, file);
  }

  @Get('readAllDocuments/:departmentId')
  @ApiOperation({ summary: 'Get all documents by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.uploadDocumentsService.findAll(departmentId);
  }

  @Get('readDocumentById/:documentId')
  @ApiOperation({ summary: 'Get document by ID' })
  async findById(@Param('documentId') documentId: string) {
    return this.uploadDocumentsService.findById(documentId);
  }

  @Patch('review-uploaded-document')
  @ApiOperation({ summary: 'Review uploaded document' })
  async review(@Body() dto: ReviewUploadedDocumentDto) {
    return this.uploadDocumentsService.review(dto);
  }

  @Patch('reject-uploaded-document')
  @ApiOperation({ summary: 'Reject uploaded document' })
  async reject(@Body() dto: RejectUploadedDocumentDto) {
    return this.uploadDocumentsService.reject(dto);
  }

  @Patch('approve-uploaded-document')
  @ApiOperation({ summary: 'Approve uploaded document' })
  async approve(@Body() dto: ApproveUploadedDocumentDto) {
    return this.uploadDocumentsService.approve(dto);
  }

  @Patch('disapprove-uploaded-document')
  @ApiOperation({ summary: 'Disapprove uploaded document' })
  async disapprove(@Body() dto: DisapproveUploadedDocumentDto) {
    return this.uploadDocumentsService.disapprove(dto);
  }

  @Patch('comment-document/:documentId')
  @ApiOperation({ summary: 'Add comment to document' })
  async addComment(
    @Param('documentId') documentId: string,
    @Body() dto: CommentDocumentDto,
  ) {
    return this.uploadDocumentsService.addComment(documentId, dto);
  }

  @Put('replaceDocument/:documentId')
  @ApiOperation({ summary: 'Replace document' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async replace(
    @Param('documentId') documentId: string,
    @Body() dto: ReplaceDocumentDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.uploadDocumentsService.replace(documentId, dto, file);
  }
}
