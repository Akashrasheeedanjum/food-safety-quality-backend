import { Controller, Post, Patch, Get, Body, Param } from '@nestjs/common';
import { FormRecordsService } from './form-records.service';
import { CreateFormRecordsDto } from './dtos/create-form-records.dto';
import { AddCommentDto } from './dtos/add-comment.dto';
import { VerifyResponseDto } from './dtos/verify-response.dto';

@Controller('form-records')
export class FormRecordsController {
  constructor(private readonly formRecordsService: FormRecordsService) {}

  @Post('submit-response')
  async submitResponse(@Body() createDto: CreateFormRecordsDto) {
    return this.formRecordsService.submitResponse(createDto);
  }

  @Patch('addComment')
  async addComment(@Body() addCommentDto: AddCommentDto) {
    return this.formRecordsService.addComment(addCommentDto);
  }

  @Patch('verify-response')
  async verifyResponse(@Body() verifyDto: VerifyResponseDto) {
    return this.formRecordsService.verifyResponse(verifyDto);
  }

  @Get('get-responses-by-formId/:formId/:departmentId')
  async getResponsesByFormId(@Param('formId') formId: string, @Param('departmentId') departmentId: string) {
    return this.formRecordsService.getResponsesByFormId(formId, departmentId);
  }

  @Get('get-record-by-recordId/:recordId')
  async getRecordByRecordId(@Param('recordId') recordId: string) {
    return this.formRecordsService.getRecordByRecordId(recordId);
  }
}
