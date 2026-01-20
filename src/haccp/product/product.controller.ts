import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';
import { ApproveProductDto } from './dtos/approve-product.dto';
import { DisapproveProductDto } from './dtos/disapprove-product.dto';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('create-product')
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return this.productService.createProduct(createProductDto);
  }

  @Get('get-all-products/:departmentId')
  async getAllProducts(@Param('departmentId') departmentId: string) {
    return this.productService.getAllProducts(departmentId);
  }

  @Get('get-product/:productId')
  async getProduct(@Param('productId') productId: string) {
    return this.productService.getProduct(productId);
  }

  @Delete('delete-product/:productId')
  async deleteProduct(@Param('productId') productId: string) {
    return this.productService.deleteProduct(productId);
  }

@Delete('delete-all-products')
async deleteAllProducts(): Promise<{ status: boolean; message: string; data: any }> {
  return this.productService.deleteAllProducts();
}


  @Patch('update-product/:productId')
  async updateProduct(
    @Param('productId') productId: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productService.updateProduct(productId, updateProductDto);
  }

  @Patch('approve-product')
  async approveProduct(@Body() approveProductDto: ApproveProductDto) {
    return this.productService.approveProduct(approveProductDto);
  }

  @Patch('disapprove-product')
  async disapproveProduct(@Body() disapproveProductDto: DisapproveProductDto) {
    return this.productService.disapproveProduct(disapproveProductDto);
  }
}
