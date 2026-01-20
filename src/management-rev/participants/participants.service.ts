import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Participants } from './schemas/participants.schema';
import { CreateParticipantsDto } from './dtos/create-participants.dto';
import { UpdateParticipantsDto } from './dtos/update-participants.dto';

@Injectable()
export class ParticipantsService {
  constructor(
    @InjectModel(Participants.name) private participantsModel: Model<Participants>,
  ) {}

  async createParticipants(createDto: CreateParticipantsDto) {
    const participant = new this.participantsModel({
      ...createDto,
      UserDepartment: createDto.departmentId,
      CreationDate: new Date(),
    });
    await participant.save();
    return { status: true, message: 'Participants document created successfully', data: participant };
  }

  async getAllParticipants(departmentId: string) {
    const participants = await this.participantsModel.find({ UserDepartment: departmentId as any }).populate('UserDepartment');
    return { status: true, data: participants };
  }

  async getParticipant(id: string) {
    const participant = await this.participantsModel.findById(id);
    if (!participant) throw new NotFoundException(`Participants document with ID: ${id} not found`);
    return { status: true, data: participant };
  }

  async deleteParticipants(id: string) {
    const deleted = await this.participantsModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException(`Participants document with ID: ${id} not found`);
    return { status: true, message: 'Participants document deleted successfully', data: deleted };
  }

  async deleteAllParticipants(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.participantsModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No Participants documents found to delete!');
    return { status: true, message: 'All Participants documents have been deleted!', data: result };
  }

  async updateParticipants(updateDto: UpdateParticipantsDto) {
    const { id, ...updates } = updateDto;
    const updated = await this.participantsModel.findByIdAndUpdate(id, { ...updates, UpdationDate: new Date() }, { new: true });
    if (!updated) throw new NotFoundException(`Participants document with ID: ${id} not found`);
    return { status: true, message: 'Participants document updated successfully', data: updated };
  }
}
