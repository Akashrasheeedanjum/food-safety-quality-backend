import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PreventiveMaintenance } from './schemas/preventive-maintenance.schema';
import { Machinery } from '../machinery/schemas/machinery.schema';
import { User } from '../../account-creation/users/schemas/user.schema';
import { CreatePreventiveMaintenanceDto } from './dtos/create-preventive-maintenance.dto';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class PreventiveMaintenanceService {
  constructor(
    @InjectModel(PreventiveMaintenance.name) private maintenanceModel: Model<PreventiveMaintenance>,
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
        { resource_type: 'auto', timeout: 60000 },
        (error, result) => {
          if (error) reject(new Error('Failed to upload file to Cloudinary'));
          else resolve(result);
        },
      );
      uploadStream.end(buffer);
    });
  }

  private calculateNextDate(dateType: string): Date {
    const nextDate = new Date();
    switch (dateType) {
      case 'Daily':
        nextDate.setDate(nextDate.getDate() + 1);
        break;
      case 'Weekly':
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case 'Monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
      case 'Quarterly':
        nextDate.setMonth(nextDate.getMonth() + 3);
        break;
      case 'Yearly':
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        break;
      default:
        throw new Error('Invalid maintenance frequency provided');
    }
    return nextDate;
  }

  async create(dto: CreatePreventiveMaintenanceDto, imageFile?: Express.Multer.File) {
    const machine = await this.machineryModel.findById(dto.machineId);
    if (!machine) throw new NotFoundException('Machine not found');

    const user = await this.userModel.findById(dto.userId);
    if (!user) throw new NotFoundException('User not found');

    let imageUrl = null;
    if (imageFile) {
      const result = await this.uploadToCloudinary(imageFile.buffer);
      imageUrl = result.secure_url;
    }

    const nextDate = this.calculateNextDate(dto.dateType);

    const maintenance = new this.maintenanceModel({
      Machinery: dto.machineId,
      UserDepartment: dto.departmentId,
      lastMaintainanceDate: new Date(),
      nextMaintainanceDate: nextDate,
      dateType: dto.dateType,
      natureOfFault: dto.natureOfFault,
      rootCause: dto.rootCause,
      detailOfWork: dto.detailOfWork,
      replacement: dto.replacement,
      uploadImage: imageUrl,
      generateCertificate: dto.generateCertificate,
      SubmitBy: user.Name,
      SubmitDate: new Date(),
    });

    await maintenance.save();
    return { status: true, message: 'Maintainance record added successfully', data: maintenance };
  }

  async findAll(departmentId: string) {
    const records = await this.maintenanceModel
      .find({ UserDepartment: departmentId })
      .populate('Machinery')
      .populate('UserDepartment');
    return { status: true, message: 'Fetched all maintenance records successfully', data: records };
  }

  async findByMachineId(machineId: string, departmentId: string) {
    const records = await this.maintenanceModel
      .find({ Machinery: machineId, UserDepartment: departmentId })
      .populate('Machinery');
    return { status: true, message: 'Fetched maintenance records successfully', data: records };
  }

  async findById(id: string) {
    const record = await this.maintenanceModel.findById(id).populate('Machinery');
    if (!record) throw new NotFoundException('No maintenance record found for the given Maintenance ID');
    return { status: true, message: 'Fetched maintenance record successfully', data: record };
  }

  async removeAll() {
    const result = await this.maintenanceModel.deleteMany();
    if (result.deletedCount === 0) throw new NotFoundException('No maintenance records found to delete.');
    return { status: true, message: `Successfully deleted ${result.deletedCount} maintenance records.` };
  }

  async remove(id: string) {
    const result = await this.maintenanceModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('No maintenance record found for the given Maintenance ID to delete.');
    return { status: true, message: 'Successfully deleted the maintenance record.' };
  }
}
