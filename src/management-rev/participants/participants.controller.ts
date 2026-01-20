import { Controller, Post, Get, Put, Delete, Body } from '@nestjs/common';
import { ParticipantsService } from './participants.service';
import { CreateParticipantsDto } from './dtos/create-participants.dto';
import { UpdateParticipantsDto } from './dtos/update-participants.dto';

@Controller('participants')
export class ParticipantsController {
  constructor(private readonly participantsService: ParticipantsService) {}

  @Post('create-participants')
  async createParticipants(@Body() createDto: CreateParticipantsDto) {
    return this.participantsService.createParticipants(createDto);
  }

  @Get('get-all-participants/:departmentId')
  async getAllParticipants(@Body('departmentId') departmentId: string) {
    return this.participantsService.getAllParticipants(departmentId);
  }

  @Get('get-participant')
  async getParticipant(@Body('id') id: string) {
    return this.participantsService.getParticipant(id);
  }

  @Delete('delete-participants')
  async deleteParticipants(@Body('id') id: string) {
    return this.participantsService.deleteParticipants(id);
  }

  @Delete('delete-all-participants')
  async deleteAllParticipants(): Promise<{ status: boolean; message: string; data: any }> {
    return this.participantsService.deleteAllParticipants();
  }

  @Put('update-participants')
  async updateParticipants(@Body() updateDto: UpdateParticipantsDto) {
    return this.participantsService.updateParticipants(updateDto);
  }
}
