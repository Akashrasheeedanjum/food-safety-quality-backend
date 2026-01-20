import { Controller, Post, Get, Patch, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ChangeRequestService } from './change-request.service';
import { CreateChangeRequestDto, ReviewChangeRequestDto, RejectChangeRequestDto, ApproveChangeRequestDto, DisapproveChangeRequestDto } from './dtos/create-change-request.dto';

@ApiTags('Change Request')
@Controller()
export class ChangeRequestController {
  constructor(private readonly changeRequestService: ChangeRequestService) {}

  @Post('addChangeRequest')
  @ApiOperation({ summary: 'Add change request' })
  async create(@Body() dto: CreateChangeRequestDto) {
    return this.changeRequestService.create(dto);
  }

  @Get('readChangeRequest/:departmentId')
  @ApiOperation({ summary: 'Get all change requests by department' })
  async findAll(@Param('departmentId') departmentId: string) {
    return this.changeRequestService.findAll(departmentId);
  }

  @Get('readChangeRequestById/:requestId')
  @ApiOperation({ summary: 'Get change request by ID' })
  async findById(@Param('requestId') requestId: string) {
    return this.changeRequestService.findById(requestId);
  }

  @Patch('review-ChangeRequest')
  @ApiOperation({ summary: 'Review change request' })
  async review(@Body() dto: ReviewChangeRequestDto) {
    return this.changeRequestService.review(dto);
  }

  @Patch('reject-ChangeRequest')
  @ApiOperation({ summary: 'Reject change request' })
  async reject(@Body() dto: RejectChangeRequestDto) {
    return this.changeRequestService.reject(dto);
  }

  @Patch('approve-ChangeRequest')
  @ApiOperation({ summary: 'Approve change request' })
  async approve(@Body() dto: ApproveChangeRequestDto) {
    return this.changeRequestService.approve(dto);
  }

  @Patch('disapprove-ChangeRequest')
  @ApiOperation({ summary: 'Disapprove change request' })
  async disapprove(@Body() dto: DisapproveChangeRequestDto) {
    return this.changeRequestService.disapprove(dto);
  }
  @Get('readAllChangeRequest/:companyId')
async readAllChangeRequest(@Param('companyId') companyId: string) {
  return this.changeRequestService.readAllChangeRequest(companyId);
}

@Get('readChangeRequestById/:requestId')
async readChangeRequestById(@Param('requestId') requestId: string) {
  return this.changeRequestService.readChangeRequestById(requestId);
}

}
