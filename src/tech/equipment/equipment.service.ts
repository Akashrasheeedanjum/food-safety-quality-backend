// TEST/tech/equipment/equipment.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Equipment, EquipmentDocument } from './schemas/equipment.schema';
import { CreateEquipmentDto } from './dtos/create-equipment.dto';

@Injectable()
export class EquipmentService {
  constructor(
    @InjectModel(Equipment.name) private equipmentModel: Model<EquipmentDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
  ) {}

  async create(createDto: CreateEquipmentDto): Promise<{ status: boolean; message: string; data: EquipmentDocument }> {
    const { departmentId, createdBy, equipmentName, equipmentLocation, Range, callibration } = createDto;

    if (!equipmentName || !equipmentLocation || !callibration || !Range) {
      throw new BadRequestException('All fields are required.');
    }

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const equipment = new this.equipmentModel({
      equipmentName,
      equipmentLocation,
      Range,
      callibration,
      UserDepartment: departmentId,
      CreatedBy: createdBy,
      CreationDate: new Date(),
    });

    const saved = await equipment.save();
    return { status: true, message: 'The Equipment is added!', data: saved };
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: EquipmentDocument[] }> {
    const equipment = await this.equipmentModel.find({ UserDepartment: departmentId }).populate('UserDepartment').exec();
    return { status: true, message: 'Successfully retrieved all equipment!', data: equipment };
  }

  async findOne(id: string): Promise<{ status: boolean; message: string; data: EquipmentDocument }> {
    const equipment = await this.equipmentModel.findById(id).exec();
    if (!equipment) {
      throw new NotFoundException('Equipment not found');
    }
    return { status: true, message: 'Equipment found!', data: equipment };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const equipment = await this.equipmentModel.findByIdAndDelete(id).exec();
    if (!equipment) {
      throw new NotFoundException('Equipment not found');
    }
    return { status: true, message: 'Equipment successfully deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.equipmentModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Equipment found to delete!');
    }
    return { status: true, message: 'All Equipment have been deleted!' };
  }
}
