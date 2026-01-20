import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Checklist } from './schemas/checklist.schema';
import { ChecklistQuestion } from './schemas/checklist-question.schema';
import { CreateChecklistDto } from './dtos/create-checklist.dto';
import { UpdateChecklistDto } from './dtos/update-checklist.dto';
import { ApproveChecklistDto } from './dtos/approve-checklist.dto';
import { DisapproveChecklistDto } from './dtos/disapprove-checklist.dto';

@Injectable()
export class CreateChecklistService {
  constructor(
    @InjectModel(Checklist.name) private checklistModel: Model<Checklist>,
    @InjectModel(ChecklistQuestion.name) private checklistQuestionModel: Model<ChecklistQuestion>,
  ) {}

  async addChecklist(createDto: CreateChecklistDto) {
    const createdQuestions = await Promise.all(
      createDto.ChecklistQuestions.map(q => this.checklistQuestionModel.create(q))
    );
    const questionsIds = createdQuestions.map(q => q._id);

    const checklist = new this.checklistModel({
      title: createDto.title,
      DocumentType: createDto.DocumentType,
      Department: createDto.Department,
      CreatedBy: createDto.createdBy,
      CreationDate: new Date(),
      ChecklistQuestions: questionsIds,
      UserDepartment: createDto.departmentId,
    });

    await checklist.save();
    return { status: true, message: 'The checklist is added!', data: checklist };
  }

  async getChecklists(departmentId: string) {
    const checklists = await this.checklistModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department UserDepartment')
      .populate({ path: 'ChecklistQuestions', model: 'ChecklistQuestion' });
    return { status: true, message: 'The following are Checklists!', data: checklists };
  }

  async getChecklistById(checklistId: string) {
    const checklist = await this.checklistModel
      .findById(checklistId)
      .populate('Department UserDepartment')
      .populate({ path: 'ChecklistQuestions', model: 'ChecklistQuestion' });
    if (!checklist) throw new NotFoundException('Checklist not found');
    return { status: true, message: 'The following are Checklists!', data: checklist };
  }

  async deleteChecklist(id: string) {
    const deleted = await this.checklistModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Checklist not found');
    return { status: true, message: 'The checklist is deleted!', data: deleted };
  }

  async deleteAllChecklists(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.checklistModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No Checklists Found to Delete!');
    return { status: true, message: 'All Checklists have been Deleted!', data: result };
  }

  async updateChecklist(updateDto: UpdateChecklistDto) {
    const currentChecklist = await this.checklistModel.findById(updateDto._id);
    if (!currentChecklist) throw new NotFoundException('Checklist not found');

    if (!updateDto.ChecklistQuestions) {
      throw new BadRequestException('ChecklistQuestions is required');
    }

    const newQuestions = updateDto.ChecklistQuestions.map(({ _id, ...q }) => q);
    const createdQuestions = await this.checklistQuestionModel.create(newQuestions);
    const questionsIds = createdQuestions.map(q => q._id);

    let updatedData: any = { ...updateDto, ChecklistQuestions: questionsIds };

    if (currentChecklist.Status === 'Approved' || currentChecklist.Status === 'Disapproved') {
      updatedData = { ...updatedData, RevisionNo: currentChecklist.RevisionNo + 1, Status: 'Pending' };
    } else if (currentChecklist.Status === 'Pending') {
      updatedData.Status = 'Pending';
    }

    const updated = await this.checklistModel.findByIdAndUpdate(updateDto._id, updatedData, { new: true });
    return { status: true, message: 'The checklist is updated!', data: updated };
  }

  async approveChecklist(approveDto: ApproveChecklistDto) {
    const checklist = await this.checklistModel.findById(approveDto.id);
    if (!checklist) throw new NotFoundException('Checklist not found');
    if (checklist.Status === 'Approved') throw new BadRequestException('Checklist is already approved');
    if (checklist.Status === 'Disapproved') throw new BadRequestException('Checklist is already disapproved');

    checklist.ApprovalDate = new Date();
    checklist.Status = 'Approved';
    checklist.ApprovedBy = approveDto.approvedBy;
    checklist.DisapprovedBy = undefined;
    checklist.DisapprovalDate = undefined;

    const updated = await this.checklistModel.findByIdAndUpdate(checklist._id, checklist, { new: true });
    return { status: true, message: 'The Checklist has been marked as approved.', data: updated };
  }

  async disapproveChecklist(disapproveDto: DisapproveChecklistDto) {
    const checklist = await this.checklistModel.findById(disapproveDto.id);
    if (!checklist) throw new NotFoundException('Checklist not found');
    if (checklist.Status === 'Disapproved') throw new BadRequestException('Checklist is already disapproved');
    if (checklist.Status === 'Approved') throw new BadRequestException('Checklist is already approved');

    checklist.DisapprovalDate = new Date();
    checklist.Status = 'Disapproved';
    checklist.DisapprovedBy = disapproveDto.disapprovedBy;
    checklist.Reason = disapproveDto.Reason;
    checklist.ApprovedBy = undefined;
    checklist.ApprovalDate = undefined;

    const updated = await this.checklistModel.findByIdAndUpdate(checklist._id, checklist, { new: true });
    return { status: true, message: 'The Checklist has been marked as disapproved.', data: updated };
  }
}
