import { Controller, Post, Get, Put, Patch, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ListOfFormsService } from './list-of-forms.service';
import { CreateListOfFormsDto, UpdateListOfFormsDto, SendFormDto, ReviewFormDto, RejectFormDto, ApproveFormDto, DisapproveFormDto } from './dtos/create-list-of-forms.dto';

@ApiTags('List Of Forms')
@Controller()
export class ListOfFormsController {
  constructor(private readonly listOfFormsService: ListOfFormsService) {}

  @Post('create-form')
  @ApiOperation({ summary: 'Create form' })
  async create(@Body() dto: CreateListOfFormsDto) {
    return this.listOfFormsService.create(dto);
  }

  @Get('get-form-by-id/:formId')
  @ApiOperation({ summary: 'Get form by ID' })
  async findById(@Param('formId') formId: string) {
    return this.listOfFormsService.findById(formId);
  }

  @Get('get-all-forms/:departmentId')
  @ApiOperation({ summary: 'Get all forms by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.listOfFormsService.findAll(departmentId);
  }

  @Get('get-forms-to-fill/:departmentId')
  @ApiOperation({ summary: 'Get forms to fill' })
  async findFormsToFill(@Param('departmentId') departmentId: string) {
    return this.listOfFormsService.findFormsToFill(departmentId);
  }

  @Put('update-form')
  @ApiOperation({ summary: 'Update form' })
  async update(@Body() dto: UpdateListOfFormsDto) {
    return this.listOfFormsService.update(dto);
  }

  @Put('send-form')
  @ApiOperation({ summary: 'Send form to departments' })
  async sendForm(@Body() dto: SendFormDto) {
    return this.listOfFormsService.sendForm(dto);
  }

  @Patch('reviewForm')
  @ApiOperation({ summary: 'Review form' })
  async review(@Body() dto: ReviewFormDto) {
    return this.listOfFormsService.review(dto);
  }

  @Patch('rejectForm')
  @ApiOperation({ summary: 'Reject form' })
  async reject(@Body() dto: RejectFormDto) {
    return this.listOfFormsService.reject(dto);
  }

  @Patch('approveForm')
  @ApiOperation({ summary: 'Approve form' })
  async approve(@Body() dto: ApproveFormDto) {
    return this.listOfFormsService.approve(dto);
  }

  @Patch('disapproveForm')
  @ApiOperation({ summary: 'Disapprove form' })
  async disapprove(@Body() dto: DisapproveFormDto) {
    return this.listOfFormsService.disapprove(dto);
  }
}
