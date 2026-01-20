// TEST/account-creation/company/company.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus,UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dtos/create-company.dto';
import { UpdateCompanyDto } from './dtos/update-company.dto';
import { UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';


@ApiTags('Companies')
@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post('create-company')
  @ApiOperation({ summary: 'Create a new company' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Company created successfully' })
  async create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companyService.create(createCompanyDto);
  }
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('get-all-companies')
  @ApiOperation({ summary: 'Get all companies' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of all companies' })
  async findAll() {
    return this.companyService.findAll();
  }

  @Get('get-company')
  @ApiOperation({ summary: 'Get company by ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Company found' })
  async findOne(@Body() body: { id: string }) {
    return this.companyService.findOne(body.id);
  }

  @Patch('update-company')
  @ApiOperation({ summary: 'Update company' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Company updated successfully' })
  async update(@Body() body: { id: string } & UpdateCompanyDto) {
    const { id, ...updateData } = body;
    return this.companyService.update(id, updateData);
  }


  @Delete('delete-company/:companyId')
  @ApiOperation({ summary: 'Delete company' })
  @ApiParam({ name: 'companyId', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Company deleted successfully' })
  async remove(@Param('companyId') id: string) {
    return this.companyService.remove(id);
  }
  

@Delete('delete-all-companies')
async deleteAllCompanies(): Promise<{ status: boolean; message: string; data: any }> {
  return this.companyService.deleteAllCompanies();
}

@Post('get-company')
async getCompanyById(@Body() companyData: any) {
  return this.companyService.getCompanyById(companyData);
}

@Post('create-company-with-file')
@UseInterceptors(FileInterceptor('Logo'))
async createCompanyWithFile(
  @Body() createCompanyDto: any,
  @UploadedFile() file?: Express.Multer.File,
) {
  return this.companyService.createCompanyWithFile(createCompanyDto, file);
}

}
