import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Processes } from './schemas/processes.schema';
import { ProcessDetail } from './schemas/process-detail.schema';
import { CreateProcessesDto } from './dtos/create-processes.dto';
import { UpdateProcessesDto } from './dtos/update-processes.dto';
import { ApproveProcessesDto } from './dtos/approve-processes.dto';
import { DisapproveProcessesDto } from './dtos/disapprove-processes.dto';

@Injectable()
export class ProcessesService {
  constructor(
    @InjectModel('Processes') private processesModel: Model<Processes>,
    @InjectModel('ProcessDetail') private processDetailModel: Model<ProcessDetail>,
    @InjectModel('Department') private departmentModel: Model<any>,
  ) {}

  async createProcess(createProcessesDto: CreateProcessesDto) {
  const processDetailsIds = await Promise.all(
    createProcessesDto.ProcessDetails.map(async (processObj) => {
      if (processObj.subProcesses && processObj.subProcesses.length > 0) {
        const createdSubProcesses = await this.processDetailModel.create(processObj.subProcesses as any);
        const subProcessesArray = Object.values(createdSubProcesses);
        const subProcessesIds = subProcessesArray.map((item: any) => item._id);

        const createdProcessDetail = new this.processDetailModel({
          Name: processObj.Name,
          ProcessNum: processObj.ProcessNum,
          Description: processObj.Description,
          subProcesses: subProcessesIds,
        });

        await createdProcessDetail.save();
        console.log('Saved ProcessDetail for :' + createdProcessDetail);
        return createdProcessDetail._id;
      } else {
        const createdProcessDetail = new this.processDetailModel({
          Name: processObj.Name,
          ProcessNum: processObj.ProcessNum,
          Description: processObj.Description,
        });

        await createdProcessDetail.save();
        console.log('Saved ProcessDetail for :' + createdProcessDetail);
        return createdProcessDetail._id;
      }
    })
  );

  const mainProcessDoc = new this.processesModel({
    Department: createProcessesDto.Department,
    ProcessName: createProcessesDto.ProcessName,
    DocumentType: createProcessesDto.DocumentType,
    CreatedBy: createProcessesDto.createdBy,
    UserDepartment: createProcessesDto.departmentId,
    ProcessDetails: processDetailsIds,
    CreationDate: new Date(),
  });

  await mainProcessDoc.save();
  console.log('Created Main Process : ' + mainProcessDoc);
  return { status: true, message: 'Process document created successfully', data: mainProcessDoc };
}


  async getAllProcesses(departmentId: string) {
    const processes = await this.processesModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department')
      .populate('UserDepartment')
      .populate({
        path: 'ProcessDetails',
        populate: { path: 'subProcesses', model: 'ProcessDetail' },
      })
      .exec();

    if (!processes) {
      throw new NotFoundException('Process documents not found');
    }

    console.log('Process documents retrieved successfully');
    return { status: true, data: processes };
  }

  async getApprovedProcesses(departmentId: string) {
    const processes = await this.processesModel
      .find({ UserDepartment: departmentId as any, Status: 'Approved' })
      .populate('Department')
      .populate('UserDepartment')
      .populate({
        path: 'ProcessDetails',
        populate: { path: 'subProcesses', model: 'ProcessDetail' },
      })
      .exec();

    if (!processes) {
      throw new NotFoundException('Process documents not found');
    }

    console.log('Process documents retrieved successfully');
    return { status: true, data: processes };
  }

  async getProcess(processId: string) {
    const process = await this.processesModel
      .findById(processId)
      .populate('Department')
      .populate('UserDepartment')
      .populate({
        path: 'ProcessDetails',
        populate: { path: 'subProcesses', model: 'ProcessDetail' },
      })
      .exec();

    if (!process) {
      throw new NotFoundException(`Process document with ID: ${processId} not found`);
    }

    console.log(`Process document with ID: ${processId} retrieved successfully`);
    return { status: true, data: process };
  }

  async getProcessDetail(processId: string) {
    const process = await this.processDetailModel
      .findById(processId)
      .populate({ path: 'subProcesses', model: 'ProcessDetail' })
      .exec();

    if (!process) {
      throw new NotFoundException(`Process document with ID: ${processId} not found`);
    }

    console.log(`Process document with ID: ${processId} retrieved successfully`);
    return { status: true, data: process };
  }

  async deleteProcess(id: string) {
    const deletedProcess = await this.processesModel.findByIdAndDelete(id);
    if (!deletedProcess) {
      throw new NotFoundException(`Process document with ID: ${id} not found`);
    }

    console.log(`Process document with ID: ${id} deleted successfully`);
    return { status: true, message: 'Process document deleted successfully', data: deletedProcess };
  }

  async deleteAllProcesses(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.processesModel.deleteMany({});
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Process documents found to delete!');
    }

    console.log(new Date().toLocaleString() + ' ' + 'DELETE All Process documents Successfully!');
    return { status: true, message: 'All Process documents have been deleted!', data: result };
  }

  async updateProcess(processId: string, updateProcessesDto: UpdateProcessesDto) {
  const existingProcess = await this.processesModel.findById(processId);
  if (!existingProcess) {
    throw new NotFoundException(`Process document with ID: ${processId} not found`);
  }

  const processDetailsIds = await Promise.all(
    (updateProcessesDto.ProcessDetails || []).map(async (processObj: any) => {
      if (processObj.subProcesses && processObj.subProcesses.length > 0) {
        const createdSubProcesses = await this.processDetailModel.create(
          processObj.subProcesses.map(process => {
            const { _id, ...newProcess } = process;
            return newProcess;
          })
        );
        const subProcessesArray = Object.values(createdSubProcesses);
        const subProcessesIds = subProcessesArray.map((item: any) => item._id);
        const { _id, ...newProcessObj } = processObj;
        const createdProcessDetail = new this.processDetailModel({
          ...newProcessObj,
          subProcesses: subProcessesIds,
        });

        await createdProcessDetail.save();
        console.log('Saved ProcessDetail for :' + createdProcessDetail);
        return createdProcessDetail._id;
      } else {
        const { _id, ...newProcess } = processObj;
        const createdProcessDetail = new this.processDetailModel({ ...newProcess });

        await createdProcessDetail.save();
        console.log('Saved ProcessDetail for :' + createdProcessDetail);
        return createdProcessDetail._id;
      }
    })
  );

  const updates = {
    ...updateProcessesDto,
    ProcessDetails: processDetailsIds,
    RevisionNo: existingProcess.RevisionNo + 1,
    UpdatedBy: updateProcessesDto.updatedBy,
    UpdationDate: new Date(),
    DisapprovalDate: undefined,
    DisapprovedBy: undefined,
    ApprovalDate: undefined,
    ApprovedBy: undefined,
    Reason: undefined,
    Status: 'Pending',
  };

  const updatedProcess = await this.processesModel.findByIdAndUpdate(processId, updates, { new: true });
  console.log(`Process document with ID: ${processId} updated successfully`);
  return { status: true, message: 'Process document updated successfully', data: updatedProcess };
}


  async approveProcess(approveProcessesDto: ApproveProcessesDto) {
    const process = await this.processesModel.findById(approveProcessesDto.id);
    if (!process) {
      throw new NotFoundException(`Process with ID: ${approveProcessesDto.id} not found.`);
    }

    if (process.Status === 'Approved') {
      throw new BadRequestException('Process is already approved.');
    }

    process.ApprovalDate = new Date();
    process.Status = 'Approved';
    process.ApprovedBy = approveProcessesDto.approvedBy;
    process.DisapprovalDate = undefined;
    process.DisapprovedBy = undefined;
    process.Reason = undefined;

    await this.processesModel.findByIdAndUpdate(process._id, process, { new: true });
    console.log(`Process with ID: ${approveProcessesDto.id} has been approved.`);
    return { status: true, message: 'The Process has been marked as approved.', data: process };
  }

  async disapproveProcess(disapproveProcessesDto: DisapproveProcessesDto) {
    const process = await this.processesModel.findById(disapproveProcessesDto.id);
    if (!process) {
      throw new NotFoundException(`Process with ID: ${disapproveProcessesDto.id} not found.`);
    }

    if (process.Status === 'Approved') {
      throw new BadRequestException('Process is already approved.');
    }

    process.DisapprovalDate = new Date();
    process.Status = 'Disapproved';
    process.Reason = disapproveProcessesDto.Reason;
    process.ApprovalDate = undefined;
    process.DisapprovedBy = disapproveProcessesDto.disapprovedBy;
    process.ApprovedBy = undefined;

    await this.processesModel.findByIdAndUpdate(process._id, process, { new: true });
    console.log(`Process with ID: ${disapproveProcessesDto.id} has been disapproved.`);
    return { status: true, message: 'The Process has been marked as disapproved.', data: process };
  }
}
