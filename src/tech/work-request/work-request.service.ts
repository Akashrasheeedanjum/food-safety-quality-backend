import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WorkRequest } from './schemas/work-request.schema';
import { Machinery } from '../machinery/schemas/machinery.schema';
import { User } from '../../account-creation/users/schemas/user.schema';
import { CreateWorkRequestDto, RejectWorkRequestDto, AcceptWorkRequestDto, CompleteWorkRequestDto } from './dtos/create-work-request.dto';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class WorkRequestService {
  constructor(
    @InjectModel(WorkRequest.name) private workRequestModel: Model<WorkRequest>,
    @InjectModel(Machinery.name) private machineryModel: Model<Machinery>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {
    cloudinary.config({
      cloud_name: process.env.cloud_name,
      api_key: process.env.api_key,
      api_secret: process.env.api_secret,
    });
  }

  private uploadToCloudinary(buffer: Buffer): Promise<any> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => {
          if (error) reject(new Error('Failed to upload file to Cloudinary'));
          else resolve(result);
        },
      );
      uploadStream.end(buffer);
    });
  }

  async create(dto: CreateWorkRequestDto, imageFile: Express.Multer.File) {
    if (dto.MachineId) {
      const machinery = await this.machineryModel.findById(dto.MachineId);
      if (!machinery) throw new NotFoundException('Machinery not found.');
    }

    const user = await this.userModel.findById(dto.userId);
    if (!user) throw new NotFoundException('User not found');

    if (!imageFile) throw new BadRequestException('Image for the work request is required.');

    const result = await this.uploadToCloudinary(imageFile.buffer);
    const imageURL = result.secure_url;

    const workRequest = new this.workRequestModel({
      Area: dto.Area,
      Priority: dto.Priority,
      Discipline: JSON.parse(dto.Discipline),
      Description: dto.Description,
      SpecialInstruction: dto.SpecialInstruction,
      imageURL,
      UserDepartment: dto.departmentId,
      Department: dto.departmentId,
      Machinery: dto.MachineId,
      CreatedBy: user.Name,
      CreationDate: new Date(),
      Date: new Date(),
      Time: new Date(),
    });

    await workRequest.save();
    return { status: true, message: 'The Maintenance Work Request (MWR) has been added successfully!', data: workRequest };
  }

  async reject(id: string, dto: RejectWorkRequestDto) {
    if (!dto.Reason || dto.Reason.trim() === '') {
      throw new BadRequestException('Rejection reason is required.');
    }

    const mwr = await this.workRequestModel.findById(id);
    if (!mwr) throw new NotFoundException('Maintenance Work Request not found.');

    mwr.Reason = dto.Reason;
    mwr.Status = 'Rejected';
    mwr.Priority = dto.Priority;
    mwr.RejectedBy = dto.rejectedBy;
    mwr.RejectionDate = new Date();
    mwr.AcceptedBy = 'Pending';
    mwr.AcceptionDate = undefined;
    mwr.CompletedBy = 'Pending';
    mwr.CompletionDate = undefined;

    await mwr.save();
    return { status: true, message: 'The Maintenance Work Request has been rejected successfully.', data: mwr };
  }

  async accept(id: string, dto: AcceptWorkRequestDto) {
    if (!dto.JobAssigned || !dto.Designation || !dto.DetailOfWork) {
      throw new BadRequestException('All fields (JobAssigned, Designation, DetailOfWork) are required.');
    }

    const mwr = await this.workRequestModel.findById(id);
    if (!mwr) throw new NotFoundException('Maintenance Work Request not found.');

    mwr.JobAssigned = dto.JobAssigned;
    mwr.Designation = dto.Designation;
    mwr.DetailOfWork = dto.DetailOfWork;
    mwr.StartTime = new Date();
    mwr.Status = 'Approved';
    mwr.AcceptedBy = dto.acceptedBy;
    mwr.AcceptionDate = new Date();
    mwr.RejectedBy = undefined;
    mwr.RejectionDate = undefined;
    mwr.CompletedBy = 'Pending';
    mwr.CompletionDate = undefined;
    mwr.Priority = dto.Priority;

    await mwr.save();
    return { status: true, message: 'The Maintenance Work Request has been accepted successfully.', data: mwr };
  }

  async complete(id: string, dto: CompleteWorkRequestDto) {
    const mwr = await this.workRequestModel.findById(id);
    if (!mwr) throw new NotFoundException('Maintenance Work Request not found.');

    if (mwr.Status === 'Completed') {
      throw new BadRequestException('Maintenance Work Request is already completed.');
    }

    mwr.EndTime = new Date();
    mwr.Status = 'Completed';
    mwr.CompletedBy = dto.completedBy;
    mwr.CompletionDate = new Date();

    await mwr.save();
    return { status: true, message: 'The Maintenance Work Request has been marked as completed.', data: mwr };
  }

  async findAll(departmentId: string) {
    const workRequests = await this.workRequestModel
      .find({ UserDepartment: departmentId })
      .populate('Department')
      .populate('Machinery')
      .populate('UserDepartment');
    return { status: true, message: 'All work requests retrieved successfully', data: workRequests };
  }

  async findById(id: string) {
    const workRequest = await this.workRequestModel
      .findById(id)
      .populate('Machinery Department');
    if (!workRequest) throw new NotFoundException('Work request not found.');
    return { status: true, message: `Work request with ID ${id} retrieved successfully`, data: workRequest };
  }

  async findByMachineId(machineId: string, departmentId: string) {
    const workRequest = await this.workRequestModel
      .find({ Machinery: machineId, UserDepartment: departmentId })
      .populate('Machinery');
    return { status: true, message: `Work request with ID ${machineId} retrieved successfully`, data: workRequest };
  }

  async removeAll() {
    await this.workRequestModel.deleteMany({});
    return { status: true, message: 'All work requests deleted successfully' };
  }

  async remove(id: string) {
    const result = await this.workRequestModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('Work request not found.');
    return { status: true, message: `Work request with ID ${id} deleted successfully` };
  }
}
