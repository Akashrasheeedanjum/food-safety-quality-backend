import { Controller, Post, Get, Put, Patch, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DocumentService } from './document.service';
import { CreateDocumentDto, UpdateDocumentDto, ReviewDocumentDto, RejectDocumentDto, ApproveDocumentDto, DisapproveDocumentDto } from './dtos/create-document.dto';

@ApiTags('Document')
@Controller()
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Post('create-document')
  @ApiOperation({ summary: 'Create document' })
  async create(@Body() dto: CreateDocumentDto) {
    return this.documentService.create(dto);
  }

  @Get('get-documents/:departmentId')
  @ApiOperation({ summary: 'Get all documents by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.documentService.findAll(departmentId);
  }

  @Get('get-documentById/:documentId')
  @ApiOperation({ summary: 'Get document by ID' })
  async findById(@Param('documentId') documentId: string) {
    return this.documentService.findById(documentId);
  }

  @Put('updateDocument')
  @ApiOperation({ summary: 'Update document' })
  async update(@Body() dto: UpdateDocumentDto) {
    return this.documentService.update(dto);
  }

  @Patch('review-document')
  @ApiOperation({ summary: 'Review document' })
  async review(@Body() dto: ReviewDocumentDto) {
    return this.documentService.review(dto);
  }

  @Patch('reject-document')
  @ApiOperation({ summary: 'Reject document' })
  async reject(@Body() dto: RejectDocumentDto) {
    return this.documentService.reject(dto);
  }

  @Patch('approve-document')
  @ApiOperation({ summary: 'Approve document' })
  async approve(@Body() dto: ApproveDocumentDto) {
    return this.documentService.approve(dto);
  }

  @Patch('disapprove-document')
  @ApiOperation({ summary: 'Disapprove document' })
  async disapprove(@Body() dto: DisapproveDocumentDto) {
    return this.documentService.disapprove(dto);
  }
}
