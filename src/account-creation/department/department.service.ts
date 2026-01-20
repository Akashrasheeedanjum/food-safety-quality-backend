// TEST/account-creation/department/department.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Department, DepartmentDocument } from './schemas/department.schema';
import { CreateDepartmentDto } from './dtos/create-department.dto';
import { UpdateDepartmentDto } from './dtos/update-department.dto';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectModel(Department.name) private departmentModel: Model<DepartmentDocument>,
    @InjectModel('Company') private companyModel: Model<any>,
    @InjectModel('User') private userModel: Model<any>,
  ) {}

  async createBulk(createDepartmentDto: CreateDepartmentDto): Promise<{ status: boolean; message: string; data: DepartmentDocument[] }> {
    const { Company, Departments } = createDepartmentDto;

    const company = await this.companyModel.findById(Company);
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const addedDepartments: DepartmentDocument[] = [];

    for (const dept of Departments) {
      const newDepartment = new this.departmentModel({
        ...dept,
        Company,
        Tabs: dept.Tabs || [],
      });
      const savedDept = await newDepartment.save();
      addedDepartments.push(savedDept);
    }

    return { status: true, message: 'Departments added successfully', data: addedDepartments };
  }

  async findAll(): Promise<DepartmentDocument[]> {
    return this.departmentModel.find().populate('Company').exec();
  }

  async findOne(id: string): Promise<DepartmentDocument> {
    const department = await this.departmentModel.findById(id).populate('Company').exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }
    return department;
  }

  async findByCompany(companyId: string): Promise<DepartmentDocument[]> {
    return this.departmentModel.find({ Company: companyId }).populate('Company').exec();
  }

  async update(id: string, updateDepartmentDto: UpdateDepartmentDto): Promise<DepartmentDocument> {
    const department = await this.departmentModel.findByIdAndUpdate(id, updateDepartmentDto, { new: true }).populate('Company').exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }
    return department;
  }

  async remove(id: string): Promise<void> {
    const result = await this.departmentModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Department not found');
    }
    await this.userModel.deleteMany({ Department: id }).exec();
  }
}
