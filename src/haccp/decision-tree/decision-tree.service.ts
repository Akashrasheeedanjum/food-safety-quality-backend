import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DecisionTree } from './schemas/decision-tree.schema';
import { Decision } from './schemas/decision.schema';
import { CreateDecisionTreeDto } from './dtos/create-decision-tree.dto';
import { UpdateDecisionTreeDto } from './dtos/update-decision-tree.dto';
import { ApproveDecisionTreeDto } from './dtos/approve-decision-tree.dto';
import { DisapproveDecisionTreeDto } from './dtos/disapprove-decision-tree.dto';

@Injectable()
export class DecisionTreeService {
  constructor(
    @InjectModel('DecisionTree') private decisionTreeModel: Model<DecisionTree>,
    @InjectModel('Decision') private decisionModel: Model<Decision>,
  ) {}

  async createDecisionTree(createDecisionTreeDto: CreateDecisionTreeDto) {
    const createdDecisions = await this.decisionModel.create(createDecisionTreeDto.Decisions as any);
    const decisionsArr = Object.values(createdDecisions);
    const decisionIds = decisionsArr.map((decisionObj: any) => decisionObj._id);

    const createdDecisionTree = new this.decisionTreeModel({
      Department: createDecisionTreeDto.Department,
      DocumentType: createDecisionTreeDto.DocumentType,
      ConductHaccp: createDecisionTreeDto.ConductHaccp,
      Decisions: decisionIds,
      CreatedBy: createDecisionTreeDto.createdBy,
      CreationDate: new Date(),
      UserDepartment: createDecisionTreeDto.departmentId,
    });

    await createdDecisionTree.save();
    console.log('Created Decision Document :' + createdDecisionTree);
    return { status: true, message: 'DecisionTree document created successfully', data: createdDecisionTree };
  }

  async getAllDecisionTrees(departmentId: string) {
    const decisionTrees = await this.decisionTreeModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department UserDepartment')
      .populate({
        path: 'ConductHaccp',
        model: 'ConductHaccp',
        populate: [
          { path: 'Teams', model: 'HaccpTeam', populate: { path: 'TeamMembers', model: 'User' } },
          { path: 'Process', model: 'Processes' },
        ],
      })
      .populate({
        path: 'Decisions',
        model: 'Decision',
        populate: { path: 'Hazard', model: 'Hazard', populate: { path: 'Process', model: 'ProcessDetail' } },
      })
      .exec();

    if (!decisionTrees) {
      throw new NotFoundException('DecisionTree documents not found');
    }

    console.log('DecisionTree documents retrieved successfully');
    return { status: true, data: decisionTrees };
  }

  async getApprovedDecisionTrees(departmentId: string) {
    const decisionTrees = await this.decisionTreeModel
      .find({ UserDepartment: departmentId as any, Status: 'Approved' })
      .populate('Department UserDepartment')
      .populate({
        path: 'ConductHaccp',
        model: 'ConductHaccp',
        populate: [
          { path: 'Teams', model: 'HaccpTeam', populate: { path: 'TeamMembers', model: 'User' } },
          { path: 'Process', model: 'Processes' },
        ],
      })
      .populate({
        path: 'Decisions',
        model: 'Decision',
        populate: { path: 'Hazard', model: 'Hazard', populate: { path: 'Process', model: 'ProcessDetail' } },
      })
      .exec();

    if (!decisionTrees) {
      throw new NotFoundException('DecisionTree documents not found');
    }

    console.log('DecisionTree documents retrieved successfully');
    return { status: true, data: decisionTrees };
  }

  async getDecisionTree(treeId: string) {
    const decisionTree = await this.decisionTreeModel
      .findById(treeId)
      .populate('Department UserDepartment')
      .populate({
        path: 'ConductHaccp',
        model: 'ConductHaccp',
        populate: [
          { path: 'Teams', model: 'HaccpTeam', populate: { path: 'TeamMembers', model: 'User' } },
          { path: 'Process', model: 'Processes' },
        ],
      })
      .populate({
        path: 'Decisions',
        model: 'Decision',
        populate: { path: 'Hazard', model: 'Hazard', populate: { path: 'Process', model: 'ProcessDetail' } },
      })
      .exec();

    if (!decisionTree) {
      throw new NotFoundException(`DecisionTree document with ID: ${treeId} not found`);
    }

    console.log(`DecisionTree document with ID: ${treeId} retrieved successfully`);
    return { status: true, data: decisionTree };
  }

  async deleteDecisionTree(id: string) {
    const deletedDecisionTree = await this.decisionTreeModel.findByIdAndDelete(id);
    if (!deletedDecisionTree) {
      throw new NotFoundException(`DecisionTree document with ID: ${id} not found`);
    }

    console.log(`DecisionTree document with ID: ${id} deleted successfully`);
    return { status: true, message: 'DecisionTree document deleted successfully', data: deletedDecisionTree };
  }

  async deleteAllDecisionTrees(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.decisionTreeModel.deleteMany({});
    if (result.deletedCount === 0) {
      throw new NotFoundException('No DecisionTree documents found to delete!');
    }

    console.log(new Date().toLocaleString() + ' ' + 'DELETE All DecisionTree documents Successfully!');
    return { status: true, message: 'All DecisionTree documents have been deleted!', data: result };
  }

  async updateDecisionTree(treeId: string, updateDecisionTreeDto: UpdateDecisionTreeDto) {
    const existingDecisionTree = await this.decisionTreeModel.findById(treeId);
    if (!existingDecisionTree) {
      throw new NotFoundException(`DecisionTree document with ID: ${treeId} not found`);
    }

    const createdDecisions = await this.decisionModel.create(
      (updateDecisionTreeDto.Decisions || []).map((decisionObj: any) => {
        const { _id, ...obj } = decisionObj;
        return obj;
      })
    );
    const decisionsArr = Object.values(createdDecisions);
    const decisionIds = decisionsArr.map((decisionObj: any) => decisionObj._id);

    const updates = {
      ...updateDecisionTreeDto,
      Decisions: decisionIds,
      RevisionNo: existingDecisionTree.RevisionNo + 1,
      ApprovalDate: undefined,
      ApprovedBy: undefined,
      DisapprovalDate: undefined,
      DisapprovedBy: undefined,
      Reason: undefined,
      Status: 'Pending',
    };

    const updatedDecisionTree = await this.decisionTreeModel.findByIdAndUpdate(treeId, updates, { new: true });
    console.log(`DecisionTree document with ID: ${treeId} updated successfully`);
    return { status: true, message: 'DecisionTree document updated successfully', data: updatedDecisionTree };
  }

  async approveDecisionTree(approveDecisionTreeDto: ApproveDecisionTreeDto) {
    const decisionTree = await this.decisionTreeModel.findById(approveDecisionTreeDto.id);
    if (!decisionTree) {
      throw new NotFoundException(`DecisionTree with ID: ${approveDecisionTreeDto.id} not found.`);
    }

    if (decisionTree.Status === 'Approved') {
      throw new BadRequestException('DecisionTree is already approved.');
    }

    decisionTree.ApprovalDate = new Date();
    decisionTree.Status = 'Approved';
    decisionTree.ApprovedBy = approveDecisionTreeDto.approvedBy;
    decisionTree.DisapprovalDate = undefined;
    decisionTree.DisapprovedBy = undefined;
    decisionTree.Reason = undefined;

    await this.decisionTreeModel.findByIdAndUpdate(decisionTree._id, decisionTree, { new: true });
    console.log(`DecisionTree with ID: ${approveDecisionTreeDto.id} has been approved.`);
    return { status: true, message: 'The DecisionTree has been marked as approved.', data: decisionTree };
  }

  async disapproveDecisionTree(disapproveDecisionTreeDto: DisapproveDecisionTreeDto) {
    const decisionTree = await this.decisionTreeModel.findById(disapproveDecisionTreeDto.id);
    if (!decisionTree) {
      throw new NotFoundException(`DecisionTree with ID: ${disapproveDecisionTreeDto.id} not found.`);
    }

    if (decisionTree.Status === 'Approved') {
      throw new BadRequestException('DecisionTree is already approved.');
    }

    decisionTree.Status = 'Disapproved';
    decisionTree.Reason = disapproveDecisionTreeDto.Reason;
    decisionTree.ApprovalDate = undefined;
    decisionTree.ApprovedBy = undefined;
    decisionTree.DisapprovedBy = disapproveDecisionTreeDto.disapprovedBy;
    decisionTree.DisapprovalDate = new Date();

    await this.decisionTreeModel.findByIdAndUpdate(decisionTree._id, decisionTree, { new: true });
    console.log(`DecisionTree with ID: ${disapproveDecisionTreeDto.id} has been disapproved.`);
    return { status: true, message: 'The DecisionTree has been marked as disapproved.', data: decisionTree };
  }
}
