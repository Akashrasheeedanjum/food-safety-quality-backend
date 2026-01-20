import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConductHaccp } from './schemas/conduct-haccp.schema';
import { Hazard } from './schemas/hazard.schema';
import { CreateConductHaccpDto } from './dtos/create-conduct-haccp.dto';
import { UpdateConductHaccpDto } from './dtos/update-conduct-haccp.dto';
import { ApproveConductHaccpDto } from './dtos/approve-conduct-haccp.dto';
import { DisapproveConductHaccpDto } from './dtos/disapprove-conduct-haccp.dto';

@Injectable()
export class ConductHaccpService {
  constructor(
    @InjectModel('ConductHaccp') private conductHaccpModel: Model<ConductHaccp>,
    @InjectModel('Hazard') private hazardModel: Model<Hazard>,
  ) {}

  async createConductHaccp(createConductHaccpDto: CreateConductHaccpDto) {
    const createdHazards = await this.hazardModel.create(createConductHaccpDto.Hazards as any);
    const hazardsArr = Object.values(createdHazards);
    const hazardsIds = hazardsArr.map((hazardObj: any) => hazardObj._id);

    const createdConductHaccp = new this.conductHaccpModel({
      Department: createConductHaccpDto.Department,
      DocumentType: createConductHaccpDto.DocumentType,
      Process: createConductHaccpDto.Process,
      Teams: createConductHaccpDto.Teams,
      CreatedBy: createConductHaccpDto.createdBy,
      Hazards: hazardsIds,
      UserDepartment: createConductHaccpDto.departmentId,
      CreationDate: new Date(),
    });

    await createdConductHaccp.save();
    console.log('Created HACCAP Conduction' + createdConductHaccp);
    return { status: true, message: 'ConductHaccp document created successfully', data: createdConductHaccp };
  }

  async getAllConductHaccp(departmentId: string) {
    const conductHaccps = await this.conductHaccpModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department Process UserDepartment')
      .populate({ path: 'Hazards', populate: { path: 'Process', model: 'ProcessDetail' } })
      .populate({ path: 'Teams', model: 'HaccpTeam' })
      .exec();

    if (!conductHaccps) {
      throw new NotFoundException('ConductHaccp documents not found');
    }

    console.log('ConductHaccp documents retrieved successfully');
    return { status: true, data: conductHaccps };
  }

  async getApprovedConductHaccp(departmentId: string) {
    const conductHaccps = await this.conductHaccpModel
      .find({ UserDepartment: departmentId as any, Status: 'Approved' })
      .populate('Department Process UserDepartment')
      .populate({ path: 'Hazards', populate: { path: 'Process', model: 'ProcessDetail' } })
      .populate({ path: 'Teams', model: 'HaccpTeam' })
      .exec();

    if (!conductHaccps) {
      throw new NotFoundException('ConductHaccp documents not found');
    }

    console.log('ConductHaccp documents retrieved successfully');
    return { status: true, data: conductHaccps };
  }

  async getConductHaccp(haccpId: string) {
    const conductHaccp = await this.conductHaccpModel
      .findById(haccpId)
      .populate('Department Process UserDepartment')
      .populate({ path: 'Hazards', populate: { path: 'Process', model: 'ProcessDetail' } })
      .populate({ path: 'Teams', model: 'HaccpTeam' })
      .exec();

    if (!conductHaccp) {
      throw new NotFoundException(`ConductHaccp document with ID: ${haccpId} not found`);
    }

    console.log(`ConductHaccp document with ID: ${haccpId} retrieved successfully`);
    return { status: true, data: conductHaccp };
  }

  async deleteConductHaccp(id: string) {
    const deletedConductHaccp = await this.conductHaccpModel.findByIdAndDelete(id);
    if (!deletedConductHaccp) {
      throw new NotFoundException(`ConductHaccp document with ID: ${id} not found`);
    }

    console.log(`ConductHaccp document with ID: ${id} deleted successfully`);
    return { status: true, message: 'ConductHaccp document deleted successfully', data: deletedConductHaccp };
  }

  async deleteAllConductHaccp(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.conductHaccpModel.deleteMany({});
    if (result.deletedCount === 0) {
      throw new NotFoundException('No ConductHaccp documents found to delete!');
    }

    console.log(new Date().toLocaleString() + ' ' + 'DELETE All ConductHaccp documents Successfully!');
    return { status: true, message: 'All ConductHaccp documents have been deleted!', data: result };
  }

  async updateConductHaccp(haccpId: string, updateConductHaccpDto: UpdateConductHaccpDto) {
    const existingConductHaccp = await this.conductHaccpModel.findById(haccpId);
    if (!existingConductHaccp) {
      throw new NotFoundException(`ConductHaccp document with ID: ${haccpId} not found`);
    }

    const createdHazards = await this.hazardModel.create(
      (updateConductHaccpDto.Hazards || []).map((hazard: any) => {
        if (hazard._id) {
          const { _id, ...newHazard } = hazard;
          return newHazard;
        } else {
          return hazard;
        }
      })
    );
    const hazardsArr = Object.values(createdHazards);
    const hazardsIds = hazardsArr.map((hazardObj: any) => hazardObj._id);

    const updates = {
      ...updateConductHaccpDto,
      RevisionNo: existingConductHaccp.RevisionNo + 1,
      UpdatedBy: updateConductHaccpDto.updatedBy,
      UpdationDate: new Date(),
      Hazards: hazardsIds,
      ApprovalDate: undefined,
      ApprovedBy: undefined,
      DisapprovalDate: undefined,
      DisapprovedBy: undefined,
      Reason: undefined,
      Status: 'Pending',
    };

    const updatedConductHaccp = await this.conductHaccpModel.findByIdAndUpdate(haccpId, updates, { new: true });
    console.log(`ConductHaccp document with ID: ${haccpId} updated successfully`);
    return { status: true, message: 'ConductHaccp document updated successfully', data: updatedConductHaccp };
  }

  async approveConductHaccp(approveConductHaccpDto: ApproveConductHaccpDto) {
    const conductHaccp = await this.conductHaccpModel.findById(approveConductHaccpDto.id);
    if (!conductHaccp) {
      throw new NotFoundException(`ConductHaccp with ID: ${approveConductHaccpDto.id} not found.`);
    }

    if (conductHaccp.Status === 'Approved') {
      throw new BadRequestException('ConductHaccp is already approved.');
    }

    conductHaccp.ApprovalDate = new Date();
    conductHaccp.Status = 'Approved';
    conductHaccp.DisapprovalDate = undefined;
    conductHaccp.DisapprovedBy = undefined;
    conductHaccp.ApprovedBy = approveConductHaccpDto.ApprovedBy;
    conductHaccp.Reason = undefined;

    await this.conductHaccpModel.findByIdAndUpdate(conductHaccp._id, conductHaccp, { new: true });
    console.log(`ConductHaccp with ID: ${approveConductHaccpDto.id} has been approved.`);
    return { status: true, message: 'The ConductHaccp has been marked as approved.', data: conductHaccp };
  }

  async disapproveConductHaccp(disapproveConductHaccpDto: DisapproveConductHaccpDto) {
    const conductHaccp = await this.conductHaccpModel.findById(disapproveConductHaccpDto.id);
    if (!conductHaccp) {
      throw new NotFoundException(`ConductHaccp with ID: ${disapproveConductHaccpDto.id} not found.`);
    }

    if (conductHaccp.Status === 'Approved') {
      throw new BadRequestException('ConductHaccp is already approved.');
    }

    conductHaccp.DisapprovalDate = new Date();
    conductHaccp.Status = 'Disapproved';
    conductHaccp.Reason = disapproveConductHaccpDto.Reason;
    conductHaccp.ApprovalDate = undefined;
    conductHaccp.DisapprovedBy = disapproveConductHaccpDto.DisapprovedBy;
    conductHaccp.ApprovedBy = undefined;

    await this.conductHaccpModel.findByIdAndUpdate(conductHaccp._id, conductHaccp, { new: true });
    console.log(`ConductHaccp with ID: ${disapproveConductHaccpDto.id} has been disapproved.`);
    return { status: true, message: 'The ConductHaccp has been marked as disapproved.', data: conductHaccp };
  }
}
