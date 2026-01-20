// TEST/hr/supplier/supplier.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Supplier, SupplierDocument } from './schemas/supplier.schema';
import { CreateSupplierDto } from './dtos/create-supplier.dto';

@Injectable()
export class SupplierService {
  constructor(
    @InjectModel(Supplier.name) private supplierModel: Model<SupplierDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
  ) {}

  async create(createSupplierDto: CreateSupplierDto): Promise<{ status: boolean; message: string; data: SupplierDocument }> {
    const { departmentId, createdBy, ...supplierData } = createSupplierDto;

    const department = await this.departmentModel.findById(departmentId);
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const supplier = new this.supplierModel({
      ...supplierData,
      UserDepartment: departmentId,
      CreatedBy: createdBy,
      CreationDate: new Date(),
    });

    const saved = await supplier.save();
    return { status: true, message: 'Supplier document created successfully', data: saved };
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; data: SupplierDocument[] }> {
    const suppliers = await this.supplierModel.find({ UserDepartment: departmentId }).populate('UserDepartment').exec();
    return { status: true, data: suppliers };
  }

  async findOne(id: string): Promise<{ status: boolean; data: SupplierDocument }> {
    const supplier = await this.supplierModel.findById(id).exec();
    if (!supplier) {
      throw new NotFoundException(`Supplier document with ID: ${id} not found`);
    }
    return { status: true, data: supplier };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const supplier = await this.supplierModel.findByIdAndDelete(id).exec();
    if (!supplier) {
      throw new NotFoundException(`Supplier document with ID: ${id} not found`);
    }
    return { status: true, message: 'Supplier document deleted successfully' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.supplierModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Supplier documents found to delete!');
    }
    return { status: true, message: 'All Supplier documents have been deleted!' };
  }

  async approve(id: string, approvedBy: string): Promise<{ status: boolean; message: string; data: SupplierDocument }> {
    const supplier = await this.supplierModel.findById(id).exec();
    if (!supplier) {
      throw new NotFoundException('Supplier not found.');
    }

    if (supplier.Status === 'Approved') {
      throw new BadRequestException('Supplier is already approved.');
    }

    const updated = await this.supplierModel.findByIdAndUpdate(
      id,
      {
        ApprovalDate: new Date(),
        Status: 'Approved',
        ApprovedBy: approvedBy,
        DisapprovalDate: undefined,
        DisapprovedBy: undefined,
      },
      { new: true }
    ).exec();

    if (!updated) {
      throw new NotFoundException('Supplier not found.');
    }

    return { status: true, message: 'The Supplier has been marked as approved.', data: updated };
  }

  async disapprove(id: string, disapprovedBy: string, reason: string): Promise<{ status: boolean; message: string; data: SupplierDocument }> {
    const supplier = await this.supplierModel.findById(id).exec();
    if (!supplier) {
      throw new NotFoundException('Supplier not found.');
    }

    if (supplier.Status === 'Approved') {
      throw new BadRequestException('Supplier is already approved.');
    }

    const updated = await this.supplierModel.findByIdAndUpdate(
      id,
      {
        DisapprovalDate: new Date(),
        Status: 'Disapproved',
        Reason: reason,
        ApprovalDate: undefined,
        DisapprovedBy: disapprovedBy,
        ApprovedBy: undefined,
      },
      { new: true }
    ).exec();

    if (!updated) {
      throw new NotFoundException('Supplier not found.');
    }

    return { status: true, message: 'The Supplier has been marked as disapproved.', data: updated };
  }

  async approveSupplier(approveSupplierDto: any) {
  const supplier = await this.supplierModel.findById(approveSupplierDto.id);
  if (!supplier) {
    throw new NotFoundException(`Supplier with ID: ${approveSupplierDto.id} not found.`);
  }
  
  if (supplier.Status === 'Approved') {
    throw new BadRequestException('Supplier is already approved.');
  }
  
  supplier.ApprovalDate = new Date();
  supplier.Status = 'Approved';
  supplier.ApprovedBy = approveSupplierDto.approvedBy;
  supplier.DisapprovalDate = undefined;
  supplier.DisapprovedBy = undefined;
  supplier.Reason = undefined;
  
  await this.supplierModel.findByIdAndUpdate(supplier._id, supplier, { new: true });
  console.log(`Supplier with ID: ${approveSupplierDto.id} has been approved.`);
  return { status: true, message: 'The Supplier has been marked as approved.', data: supplier };
}

async disapproveSupplier(disapproveSupplierDto: any) {
  const supplier = await this.supplierModel.findById(disapproveSupplierDto.id);
  if (!supplier) {
    throw new NotFoundException(`Supplier with ID: ${disapproveSupplierDto.id} not found.`);
  }
  
  if (supplier.Status === 'Approved') {
    throw new BadRequestException('Supplier is already approved.');
  }
  
  supplier.DisapprovalDate = new Date();
  supplier.Status = 'Disapproved';
  supplier.Reason = disapproveSupplierDto.Reason;
  supplier.ApprovalDate = undefined;
  supplier.DisapprovedBy = disapproveSupplierDto.disapprovedBy;
  supplier.ApprovedBy = undefined;
  
  await this.supplierModel.findByIdAndUpdate(supplier._id, supplier, { new: true });
  console.log(`Supplier with ID: ${disapproveSupplierDto.id} has been disapproved.`);
  return { status: true, message: 'The Supplier has been marked as disapproved.', data: supplier };
}

async deleteSupplierById(deleteData: any) {
  const deletedSupplier = await this.supplierModel.findByIdAndDelete(deleteData.id);
  if (!deletedSupplier) {
    throw new NotFoundException(`Supplier with ID: ${deleteData.id} not found`);
  }
  
  console.log(`Supplier with ID: ${deleteData.id} deleted successfully`);
  return { status: true, message: 'Supplier deleted successfully', data: deletedSupplier };
}

}
