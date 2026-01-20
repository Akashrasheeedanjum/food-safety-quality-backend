import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Module, ModuleDocument } from './schemas/modules.schema';
import { CreateModuleDto } from './dtos/create-modules.dto';
import { UpdateModuleDto } from './dtos/update-modules.dto';

@Injectable()
export class ModuleService {
  constructor(
    @InjectModel(Module.name) private moduleModel: Model<ModuleDocument>,
  ) {}

  async create(createModuleDto: CreateModuleDto): Promise<ModuleDocument> {
    try {
      const module = new this.moduleModel(createModuleDto);
      return await module.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Module ID already exists');
      }
      throw error;
    }
  }

  async findAll(): Promise<ModuleDocument[]> {
    return this.moduleModel.find().populate('Company').exec();
  }

  async findOne(id: string): Promise<ModuleDocument> {
    const module = await this.moduleModel.findById(id).populate('Company').exec();
    if (!module) {
      throw new NotFoundException('Module not found');
    }
    return module;
  }

  async findByCompany(companyId: string): Promise<ModuleDocument[]> {
    return this.moduleModel.find({ Company: companyId }).populate('Company').exec();
  }

  async findByModuleId(moduleId: string): Promise<ModuleDocument> {
    const module = await this.moduleModel.findOne({ ModuleId: moduleId }).populate('Company').exec();
    if (!module) {
      throw new NotFoundException('Module not found');
    }
    return module;
  }

  async update(id: string, updateModuleDto: UpdateModuleDto): Promise<ModuleDocument> {
    const module = await this.moduleModel.findByIdAndUpdate(
      id,
      updateModuleDto,
      { new: true }
    ).populate('Company').exec();
    
    if (!module) {
      throw new NotFoundException('Module not found');
    }
    return module;
  }

  async remove(id: string): Promise<void> {
    const result = await this.moduleModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Module not found');
    }
  }
}
