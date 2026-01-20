// TEST/hr/training/training.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Training, TrainingDocument } from './schemas/training.schema';
import { CreateTrainingDto } from './dtos/create-training.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import axios from 'axios';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

@Injectable()
export class TrainingService {
  constructor(
    @InjectModel(Training.name) private trainingModel: Model<TrainingDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
    @InjectModel('Company') private companyModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(
    createTrainingDto: CreateTrainingDto,
    files?: { TrainingMaterial?: Express.Multer.File[] }
  ): Promise<{ status: boolean; message: string; data: TrainingDocument }> {
    const { departmentId, companyId, createdBy, ...trainingData } = createTrainingDto;

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const company = await this.companyModel.findById(companyId).exec();
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    let materialUrl: string | undefined;

    if (files?.TrainingMaterial?.[0]) {
      materialUrl = await this.processTrainingMaterial(files.TrainingMaterial[0], company, createdBy);
    }

    const training = new this.trainingModel({
      ...trainingData,
      UserDepartment: departmentId,
      TrainingMaterial: materialUrl,
      CreatedBy: createdBy,
      CreationDate: new Date(),
    });

    const saved = await training.save();
    return { status: true, message: 'The Training has been Added!', data: saved };
  }

  private async processTrainingMaterial(materialFile: Express.Multer.File, company: any, createdBy: string): Promise<string> {
    const response = await axios.get(company.CompanyLogo, { responseType: 'arraybuffer' });
    const pdfDoc = await PDFDocument.load(materialFile.buffer);
    const logoImage = Buffer.from(response.data);

    const isJpg = company.CompanyLogo.includes('.jpeg') || company.CompanyLogo.includes('.jpg');
    const isPng = company.CompanyLogo.includes('.png');

    let pdfLogoImage;
    if (isJpg) {
      pdfLogoImage = await pdfDoc.embedJpg(logoImage);
    } else if (isPng) {
      pdfLogoImage = await pdfDoc.embedPng(logoImage);
    }

    const firstPage = pdfDoc.insertPage(0);
    await this.addFirstPage(firstPage, pdfLogoImage, company, createdBy, pdfDoc);

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    pdfDoc.getPages().slice(1).forEach((page) => {
      const { width, height } = page.getSize();
      const extraSpace = 24;

      page.setSize(width, height + extraSpace);
      page.translateContent(0, -extraSpace);

      const watermarkText = 'Training Document';
      const watermarkFontSize = 15;
      const watermarkTextWidth = helveticaFont.widthOfTextAtSize(watermarkText, watermarkFontSize);
      const centerWatermarkX = width / 2 - watermarkTextWidth / 2;
      const centerWatermarkY = height + extraSpace - 10;

      page.drawText(watermarkText, {
        x: centerWatermarkX,
        y: centerWatermarkY,
        size: watermarkFontSize,
        color: rgb(0, 0, 0),
      });

      const companyText = `${company.CompanyName}`;
      const companyTextFontSize = 10;
      const companyTextWidth = helveticaFont.widthOfTextAtSize(companyText, companyTextFontSize);
      const centerCompanyTextX = width - companyTextWidth - 20;
      const centerCompanyTextY = height + extraSpace;

      page.drawText(companyText, {
        x: centerCompanyTextX,
        y: centerCompanyTextY,
        size: companyTextFontSize,
        color: rgb(0, 0, 0),
      });
    });

    const modifiedPdfBuffer = Buffer.from(await pdfDoc.save());
    return this.cloudinaryService.uploadBuffer(modifiedPdfBuffer);
  }

  private async addFirstPage(page: any, logoImage: any, company: any, createdBy: string, pdfDoc: PDFDocument): Promise<void> {
    const { width, height } = page.getSize();
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const logoDims = { width: 300, height: 300 };
    const centerTextX = width / 2;

    page.drawImage(logoImage, {
      x: centerTextX - logoDims.width / 2,
      y: height - 400,
      width: logoDims.width,
      height: logoDims.height,
    });

    const fontSize = 25;
    page.drawText(company.CompanyName, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.CompanyName, fontSize) / 2,
      y: height - 420,
      color: rgb(0, 0, 0),
      size: fontSize,
    });

    const contactText = `Contact # ${company.PhoneNo}`;
    page.drawText(contactText, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(contactText, fontSize) / 2,
      y: height - 450,
      color: rgb(0, 0, 0),
      size: fontSize,
    });

    page.drawText(company.Email, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.Email, fontSize) / 2,
      y: height - 480,
      color: rgb(0, 0, 0),
      size: fontSize,
    });

    const uploadByText = `Uploaded By : ${createdBy}`;
    page.drawText(uploadByText, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(uploadByText, 20) / 2,
      y: height - 560,
      color: rgb(0, 0, 0),
      size: 20,
    });

    const uploadDateText = `Uploaded Date : ${new Date().toLocaleDateString('en-GB')}`;
    page.drawText(uploadDateText, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(uploadDateText, 20) / 2,
      y: height - 590,
      color: rgb(0, 0, 0),
      size: 20,
    });
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: TrainingDocument[] }> {
    const trainings = await this.trainingModel.find({ UserDepartment: departmentId }).populate('UserDepartment').exec();
    return { status: true, message: 'The Following are Trainings!', data: trainings };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const training = await this.trainingModel.findByIdAndDelete(id).exec();
    if (!training) {
      throw new NotFoundException('This Training is Not found!');
    }
    return { status: true, message: 'The Following Training has been Deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.trainingModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Trainings Found to Delete!');
    }
    return { status: true, message: 'All Trainings have been Deleted!' };
  }
}
