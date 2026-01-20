// TEST/hr/employee/employee.service.ts
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from './schemas/employee.schema';
import { CreateEmployeeDto } from './dtos/create-employee.dto';
import { UpdateEmployeeDto } from './dtos/update-employee.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
@Injectable()
export class EmployeeService {
  constructor(
    @InjectModel(Employee.name) private employeeModel: Model<EmployeeDocument>,
    @InjectModel('Company') private companyModel: Model<any>,
    @InjectModel('Department') private departmentModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<{ status: boolean; message: string; data: EmployeeDocument }> {
    const { companyId, departmentId, Email, CNIC, ...employeeData } = createEmployeeDto;

    const emailExist = await this.employeeModel.findOne({ Email });
    if (emailExist) {
      throw new ConflictException('Employee with Email already exists!');
    }

    const company = await this.companyModel.findById(companyId);
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const department = await this.departmentModel.findById(departmentId);
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const cnicString = Array.isArray(CNIC) ? CNIC.join('') : CNIC;

    const employee = new this.employeeModel({
      ...employeeData,
      Email,
      CNIC: cnicString,
      Company: companyId,
      Department: departmentId,
      UserDepartment: departmentId,
      CreationDate: new Date(),
    });

    const saved = await employee.save();
    return { status: true, message: 'The employee is added!', data: saved };
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: EmployeeDocument[] }> {
    const employees = await this.employeeModel.find({ UserDepartment: departmentId })
      .populate('Department')
      .populate('UserDepartment')
      .exec();
    return { status: true, message: 'The Following Are Employees!', data: employees };
  }

  async findAll(): Promise<EmployeeDocument[]> {
    return this.employeeModel.find()
      .populate('Company')
      .populate('Department')
      .populate('UserDepartment')
      .exec();
  }

  async findOne(id: string): Promise<EmployeeDocument> {
    const employee = await this.employeeModel.findById(id)
      .populate('Company')
      .populate('Department')
      .populate('UserDepartment')
      .exec();
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<EmployeeDocument> {
    const employee = await this.employeeModel.findByIdAndUpdate(id, updateEmployeeDto, { new: true })
      .populate('Company')
      .populate('Department')
      .populate('UserDepartment')
      .exec();
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const employee = await this.employeeModel.findByIdAndDelete(id).exec();
    if (!employee) {
      throw new NotFoundException('This Employee is Not found!');
    }
    return { status: true, message: 'The Following Employee has been Deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.employeeModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Employees Found to Delete!');
    }
    return { status: true, message: 'All employees have been deleted!' };
  }
  

async readEmployee(departmentId: string) {
  const employees = await this.employeeModel
    .find({ UserDepartment: departmentId })
    .populate('Department UserDepartment')
    .exec();
  
  return { status: true, data: employees };
}

async createEmployeeWithFiles(createEmployeeDto: any, files?: { Image?: Express.Multer.File[], CV?: Express.Multer.File[] }) {
  let imageUrl = '';
  let cvUrl = '';
  
  if (files?.Image?.[0]) {
    imageUrl = await this.cloudinaryService.uploadBuffer(files.Image[0].buffer);
  }
  
  if (files?.CV?.[0]) {
    // Add PDF processing with company logo here
    cvUrl = await this.cloudinaryService.uploadBuffer(files.CV[0].buffer);
  }
  
  const employee = new this.employeeModel({
    ...createEmployeeDto,
    EmployeeImage: imageUrl,
    EmployeeCV: cvUrl,
  });
  
  await employee.save();
  return { status: true, message: 'Employee created successfully', data: employee };
}

}
