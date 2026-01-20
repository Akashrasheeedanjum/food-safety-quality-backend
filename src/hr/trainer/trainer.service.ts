// TEST/hr/trainer/trainer.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../../account-creation/users/schemas/user.schema';
import { CreateTrainerDto } from './dtos/create-trainer.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import { EmailService } from '../../email/email.service';
import * as CryptoJS from 'crypto-js';
import axios from 'axios';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

@Injectable()
export class TrainerService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel('Company') private companyModel: Model<any>,
    @InjectModel('Department') private departmentModel: Model<any>,
    private cloudinaryService: CloudinaryService,
    private emailService: EmailService,
  ) {}

  async create(
    createTrainerDto: CreateTrainerDto,
    files?: { TrainerImage?: Express.Multer.File[]; TrainerDocument?: Express.Multer.File[] }
  ): Promise<{ status: boolean; message: string; data: UserDocument }> {
    const { companyId, departmentId, Password, createdBy, ...trainerData } = createTrainerDto;

    const company = await this.companyModel.findById(companyId).exec();
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const userNameExist = await this.userModel.findOne({ UserName: trainerData.UserName });
    if (userNameExist) {
      throw new ConflictException('UserName already exists!');
    }

    let imageUrl: string | undefined;
    let documentUrl: string | undefined;

    if (files?.TrainerImage?.[0]) {
      imageUrl = await this.cloudinaryService.uploadFile(files.TrainerImage[0]);
    }

    if (files?.TrainerDocument?.[0]) {
      documentUrl = await this.processTrainerDocument(files.TrainerDocument[0], company, createdBy);
    }

    const encryptedPassword = CryptoJS.AES.encrypt(Password, process.env.PASS_CODE || 'default-secret').toString();

    const newUser = new this.userModel({
      ...trainerData,
      UserDepartment: departmentId,
      Department: departmentId,
      Company: companyId,
      isTrainer: true,
      TrainerImage: imageUrl,
      TrainerDocument: documentUrl,
      CreatedBy: createdBy,
      CreationDate: new Date(),
      Password: encryptedPassword,
    });

    const saved = await newUser.save();

    await this.emailService.sendTrainerRegistrationEmail(saved.Email, saved.Name, saved.UserName, Password);

    return { status: true, message: 'The Trainer is added!', data: saved };
  }

  private async processTrainerDocument(documentFile: Express.Multer.File, company: any, createdBy: string): Promise<string> {
    const response = await axios.get(company.CompanyLogo, { responseType: 'arraybuffer' });
    const pdfDoc = await PDFDocument.load(documentFile.buffer);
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

      const watermarkText = 'Trainer Document';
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

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: UserDocument[] }> {
    const trainers = await this.userModel.find({ isTrainer: true, UserDepartment: departmentId }).populate('UserDepartment').exec();
    return { status: true, message: 'The Following are the Trainers!', data: trainers };
  }

  async assignTabs(id: string, tabs: any[]): Promise<{ status: boolean; message: string; data: UserDocument }> {
    const trainer = await this.userModel.findByIdAndUpdate(id, { Tabs: tabs }, { new: true }).exec();
    if (!trainer) {
      throw new NotFoundException(`Trainer document with ID: ${id} not found`);
    }
    return { status: true, message: 'Trainer document updated successfully', data: trainer };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const trainer = await this.userModel.findByIdAndDelete(id).exec();
    if (!trainer) {
      throw new NotFoundException('This Trainer is Not found!');
    }
    return { status: true, message: 'The following Trainer has been Deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.userModel.deleteMany({ isTrainer: true }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No Trainers Found to Delete!');
    }
    return { status: true, message: 'All Trainers have been Deleted!' };
  }
}
