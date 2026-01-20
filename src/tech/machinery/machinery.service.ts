// TEST/tech/machinery/machinery.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Machinery, MachineryDocument } from './schemas/machinery.schema';
import { CreateMachineryDto } from './dtos/create-machinery.dto';

@Injectable()
export class MachineryService {
  constructor(
    @InjectModel(Machinery.name) private machineryModel: Model<MachineryDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
  ) {}

  async create(createDto: CreateMachineryDto): Promise<{ status: boolean; message: string; data: MachineryDocument }> {
    const { departmentId, createdBy, machineName, machinaryLocation, maintenanceFrequency } = createDto;

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const machinery = new this.machineryModel({
      machineName,
      UserDepartment: departmentId,
      machinaryLocation,
      maintenanceFrequency,
      CreatedBy: createdBy,
      CreationDate: new Date(),
    });

    const saved = await machinery.save();
    return { status: true, message: 'The Machinery is added!', data: saved };
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: MachineryDocument[] }> {
    const machinery = await this.machineryModel.find({ UserDepartment: departmentId }).populate('UserDepartment').exec();
    return { status: true, message: 'The following are Machinery!', data: machinery };
  }

  async findOne(id: string): Promise<{ status: boolean; message: string; data: MachineryDocument }> {
    const machinery = await this.machineryModel.findById(id).exec();
    if (!machinery) {
      throw new NotFoundException('Machinery not found');
    }
    return { status: true, message: 'The following employee!', data: machinery };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const machinery = await this.machineryModel.findByIdAndDelete(id).exec();
    if (!machinery) {
      throw new NotFoundException('Machinery not found');
    }
    return { status: true, message: 'The following employee is deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.machineryModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No machinery found to delete!');
    }
    return { status: true, message: 'All machinery have been deleted!' };
  }
}
