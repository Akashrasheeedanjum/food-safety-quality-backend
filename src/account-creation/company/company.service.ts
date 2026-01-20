// TEST/account-creation/company/company.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Company, CompanyDocument } from './schemas/company.schema';
import { CreateCompanyDto } from './dtos/create-company.dto';
import { UpdateCompanyDto } from './dtos/update-company.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';

@Injectable()
export class CompanyService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
    @InjectModel('User') private userModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(createCompanyDto: CreateCompanyDto): Promise<{ status: boolean; message: string; data: CompanyDocument }> {
    try {
      const company = new this.companyModel(createCompanyDto);
      const saved = await company.save();
      return { status: true, message: 'Company document created successfully', data: saved };
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Company name or short name already exists');
      }
      throw error;
    }
  }

  async findAll(): Promise<{ status: boolean; data: CompanyDocument[] }> {
    const companies = await this.companyModel.find().exec();
    return { status: true, data: companies };
  }

  async findOne(id: string): Promise<{ status: boolean; data: CompanyDocument }> {
    const company = await this.companyModel.findById(id).exec();
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return { status: true, data: company };
  }

  async update(id: string, updateCompanyDto: UpdateCompanyDto): Promise<{ status: boolean; message: string; data: CompanyDocument }> {
    const company = await this.companyModel.findByIdAndUpdate(id, updateCompanyDto, { new: true }).exec();
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return { status: true, message: 'Company document updated successfully', data: company };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const company = await this.companyModel.findByIdAndDelete(id).exec();
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    await this.departmentModel.deleteMany({ Company: id }).exec();
    await this.userModel.deleteMany({ Company: id }).exec();
    return { status: true, message: 'Company document deleted successfully' };
  }
  async deleteAllCompanies(): Promise<{ status: boolean; message: string; data: any }> {
  const result = await this.companyModel.deleteMany({});
  if (result.deletedCount === 0) {
    throw new NotFoundException('No Company documents found to delete!');
  }
  
  console.log(new Date().toLocaleString() + ' ' + 'DELETE All Company documents Successfully!');
  return { status: true, message: 'All Company documents have been deleted!', data: result };
}

async getCompanyById(companyData: any) {
  const company = await this.companyModel.findById(companyData.id);
  if (!company) {
    throw new NotFoundException('Company not found');
  }
  return { status: true, data: company };
}

async createCompanyWithFile(createCompanyDto: any, file?: Express.Multer.File) {
  let logoUrl = '';
  if (file) {
    logoUrl = await this.cloudinaryService.uploadBuffer(file.buffer);
  }
  
  const company = new this.companyModel({
    ...createCompanyDto,
    Logo: logoUrl,
  });
  
  await company.save();
  return { status: true, message: 'Company created successfully', data: company };
}

}
