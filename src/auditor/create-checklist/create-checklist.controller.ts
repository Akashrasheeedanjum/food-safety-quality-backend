import { Controller, Post, Get, Put, Patch, Delete, Body, Param } from '@nestjs/common';
import { CreateChecklistService } from './create-checklist.service';
import { CreateChecklistDto } from './dtos/create-checklist.dto';
import { UpdateChecklistDto } from './dtos/update-checklist.dto';
import { ApproveChecklistDto } from './dtos/approve-checklist.dto';
import { DisapproveChecklistDto } from './dtos/disapprove-checklist.dto';

@Controller('checklist')
export class CreateChecklistController {
  constructor(private readonly createChecklistService: CreateChecklistService) {}

  @Post('addChecklist')
  async addChecklist(@Body() createDto: CreateChecklistDto) {
    return this.createChecklistService.addChecklist(createDto);
  }

  @Get('getChecklists/:departmentId')
  async getChecklists(@Param('departmentId') departmentId: string) {
    return this.createChecklistService.getChecklists(departmentId);
  }

  @Get('getChecklistById/:checklistId')
  async getChecklistById(@Param('checklistId') checklistId: string) {
    return this.createChecklistService.getChecklistById(checklistId);
  }

  @Delete('deleteChecklist')
  async deleteChecklist(@Body('id') id: string) {
    return this.createChecklistService.deleteChecklist(id);
  }

  @Delete('deleteAllChecklist')
  async deleteAllChecklists(): Promise<{ status: boolean; message: string; data: any }> {
    return this.createChecklistService.deleteAllChecklists();
  }

  @Put('updateChecklist')
  async updateChecklist(@Body() updateDto: UpdateChecklistDto) {
    return this.createChecklistService.updateChecklist(updateDto);
  }

  @Patch('approveChecklist')
  async approveChecklist(@Body() approveDto: ApproveChecklistDto) {
    return this.createChecklistService.approveChecklist(approveDto);
  }

  @Patch('disapproveChecklist')
  async disapproveChecklist(@Body() disapproveDto: DisapproveChecklistDto) {
    return this.createChecklistService.disapproveChecklist(disapproveDto);
  }
}
