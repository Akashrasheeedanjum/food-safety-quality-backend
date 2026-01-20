import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';
import { ApproveProductDto } from './dtos/approve-product.dto';
import { DisapproveProductDto } from './dtos/disapprove-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel('Product') private productModel: Model<Product>,
    @InjectModel('Department') private departmentModel: Model<any>,
    @InjectModel('User') private userModel: Model<any>,
  ) {}

  async createProduct(createProductDto: CreateProductDto) {
    const user = await this.userModel.findById(createProductDto.userId).populate('Company Department');
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const department = await this.departmentModel.findById(createProductDto.Department);
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const createdProduct = new this.productModel({
      Department: createProductDto.Department,
      DocumentType: createProductDto.DocumentType,
      ProductDetails: createProductDto.ProductDetails,
      CreatedBy: createProductDto.createdBy,
      CreationDate: new Date(),
      UserDepartment: createProductDto.departmentId,
      User: user,
    });

    await createdProduct.save();
    return { status: true, message: 'Product document created successfully', data: createdProduct };
  }

  async getAllProducts(departmentId: string) {
    const products = await this.productModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department')
      .populate({ path: 'UserDepartment', model: 'Department' })
      .exec();

    if (!products) {
      throw new NotFoundException('Product documents not found');
    }

    console.log('Product documents retrieved successfully');
    return { status: true, data: products };
  }

  async getProduct(productId: string) {
    const product = await this.productModel
      .findById(productId)
      .populate('Department')
      .populate({ path: 'UserDepartment', model: 'Department' })
      .exec();

    if (!product) {
      throw new NotFoundException(`Product document with ID: ${productId} not found`);
    }

    console.log(`Product document with ID: ${productId} retrieved successfully`);
    return { status: true, data: product };
  }

  async deleteProduct(productId: string) {
    const deletedProduct = await this.productModel.findByIdAndDelete(productId);
    if (!deletedProduct) {
      throw new NotFoundException(`Product document with ID: ${productId} not found`);
    }

    console.log(`Product document with ID: ${productId} deleted successfully`);
    return { status: true, message: 'Product document deleted successfully', data: deletedProduct };
  }

  async deleteAllProducts(): Promise<{ status: boolean; message: string; data: any }> {
  const result = await this.productModel.deleteMany({});
  if (result.deletedCount === 0) {
    throw new NotFoundException('No Product documents found to delete!');
  }

  console.log(new Date().toLocaleString() + ' ' + 'DELETE All Product documents Successfully!');
  return { status: true, message: 'All Product documents have been deleted!', data: result };
}


  async updateProduct(productId: string, updateProductDto: UpdateProductDto) {
    const existingProduct = await this.productModel.findById(productId);
    if (!existingProduct) {
      throw new NotFoundException(`Product document with ID: ${productId} not found`);
    }

    const updates = {
      ...updateProductDto,
      RevisionNo: existingProduct.RevisionNo + 1,
      UpdatedBy: updateProductDto.updatedBy,
      UpdationDate: new Date(),
      Status: 'Pending',
      ApprovedBy: undefined,
      ApprovalDate: undefined,
      DisapprovalDate: undefined,
      DisapprovedBy: undefined,
      Reason: undefined,
    };

    const updatedProduct = await this.productModel.findByIdAndUpdate(productId, updates, { new: true });
    console.log(`Product document with ID: ${productId} updated successfully`);
    return { status: true, message: 'Product document updated successfully', data: updatedProduct };
  }

  async approveProduct(approveProductDto: ApproveProductDto) {
    const product = await this.productModel.findById(approveProductDto.id);
    if (!product) {
      throw new NotFoundException(`Product with ID: ${approveProductDto.id} not found.`);
    }

    if (product.Status === 'Approved') {
      throw new BadRequestException('Product is already approved.');
    }

    product.ApprovalDate = new Date();
    product.Status = 'Approved';
    product.DisapprovalDate = undefined;
    product.DisapprovedBy = undefined;
    product.ApprovedBy = approveProductDto.approvedBy;
    product.Reason = undefined;

    await this.productModel.findByIdAndUpdate(product._id, product, { new: true });
    console.log(`Product with ID: ${approveProductDto.id} has been approved.`);
    return { status: true, message: 'The Product has been marked as approved.', data: product };
  }

  async disapproveProduct(disapproveProductDto: DisapproveProductDto) {
    const product = await this.productModel.findById(disapproveProductDto.id);
    if (!product) {
      throw new NotFoundException(`Product with ID: ${disapproveProductDto.id} not found.`);
    }

    if (product.Status === 'Approved') {
      throw new BadRequestException('Product is already approved.');
    }

    product.DisapprovalDate = new Date();
    product.Status = 'Disapproved';
    product.Reason = disapproveProductDto.Reason;
    product.ApprovalDate = undefined;
    product.DisapprovedBy = disapproveProductDto.disapprovedBy;
    product.ApprovedBy = undefined;

    await this.productModel.findByIdAndUpdate(product._id, product, { new: true });
    console.log(`Product with ID: ${disapproveProductDto.id} has been disapproved.`);
    return { status: true, message: 'The Product has been marked as disapproved.', data: product };
  }
}
