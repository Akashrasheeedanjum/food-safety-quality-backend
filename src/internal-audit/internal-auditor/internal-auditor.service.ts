import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAuditorDto } from './dtos/create-auditor.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import { EmailService } from '../../email/email.service';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import * as CryptoJS from 'crypto-js';
import axios from 'axios';

@Injectable()
export class InternalAuditorService {
  constructor(
    @InjectModel('User') private userModel: Model<any>,
    private cloudinaryService: CloudinaryService,
    private emailService: EmailService,
  ) {}

  async addAuditor(createDto: CreateAuditorDto, files: any) {
    const userNameExist = await this.userModel.findOne({ UserName: createDto.UserName });
    if (userNameExist) {
      throw new BadRequestException('UserName already exists!');
    }

    const requestUser = await this.userModel.findById(createDto.userId).populate('Company Department');

    let auditorImageUrl: string | undefined;
    let auditorDocumentUrl: string | undefined;
    let approvedAuditorDocumentUrl: string | undefined;

    // Process AuditorImage
    if (files['AuditorImage']) {
      auditorImageUrl = await this.cloudinaryService.uploadFile(files['AuditorImage'][0]);
    }

    // Process AuditorDocument with PDF watermarking
    if (files['AuditorDocument']) {
      const modifiedPdf = await this.processPdfWithWatermark(
        files['AuditorDocument'][0].buffer,
        requestUser,
        'Auditor Document'
      );
      auditorDocumentUrl = await this.cloudinaryService.uploadBuffer(modifiedPdf);
    }

    // Process ApprovedAuditorLetter with PDF watermarking
    if (files['ApprovedAuditorLetter']) {
      const modifiedPdf = await this.processPdfWithWatermark(
        files['ApprovedAuditorLetter'][0].buffer,
        requestUser,
        'Approved Auditor Document'
      );
      approvedAuditorDocumentUrl = await this.cloudinaryService.uploadBuffer(modifiedPdf);
    }

    const newUser = new this.userModel({
      Name: createDto.Name,
      UserName: createDto.UserName,
      Email: createDto.Email,
      ContactNo: createDto.ContactNo,
      ApprovedInternalAuditor: createDto.ApprovedInternalAuditor || false,
      AuditorImage: auditorImageUrl,
      Company: requestUser.Company._id,
      Department: requestUser.Department._id,
      AuditorDocument: auditorDocumentUrl,
      ApprovedAuditorLetter: approvedAuditorDocumentUrl,
      CreatedBy: requestUser.Name,
      CreationDate: new Date(),
      UserDepartment: requestUser.Department._id,
      Password: CryptoJS.AES.encrypt(createDto.Password, process.env.PASS_CODE).toString(),
      isAuditor: true,
    });

    await newUser.save();

    // Send email
    const emailBody = `Dear ${newUser.Name},

Your auditor account has been created successfully.

Username: ${createDto.UserName}
Password: ${createDto.Password}

Please login and change your password.

Best regards,
Food Safety Quality Team`;

    try {
      await this.emailService.sendEmail(newUser.Email, 'Auditor Registration Confirmation', emailBody);
    } catch (error) {
      console.error('Email sending failed:', error);
    }

    return { status: true, message: 'The Auditor is added!', data: newUser };
  }

  private async processPdfWithWatermark(buffer: Buffer, user: any, watermarkText: string): Promise<Buffer> {
    const response = await axios.get(user.Company.CompanyLogo, { responseType: 'arraybuffer' });
    const pdfDoc = await PDFDocument.load(buffer);
    const logoImage = Buffer.from(response.data);
    const isJpg = user.Company.CompanyLogo.includes('.jpeg') || user.Company.CompanyLogo.includes('.jpg');
    const pdfLogoImage = isJpg ? await pdfDoc.embedJpg(logoImage) : await pdfDoc.embedPng(logoImage);

    const firstPage = pdfDoc.insertPage(0);
    await this.addFirstPage(firstPage, pdfLogoImage, user.Company, user);

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    pdfDoc.getPages().slice(1).forEach(page => {
      const { width, height } = page.getSize();
      const extraSpace = 24;
      page.setSize(width, height + extraSpace);
      page.translateContent(0, -extraSpace);

      page.drawText(watermarkText, {
        x: width / 2 - helveticaFont.widthOfTextAtSize(watermarkText, 15) / 2,
        y: height + extraSpace - 10,
        size: 15,
        color: rgb(0, 0, 0),
      });

      page.drawText(user.Company.CompanyName, {
        x: width - helveticaFont.widthOfTextAtSize(user.Company.CompanyName, 10) - 20,
        y: height + extraSpace,
        size: 10,
        color: rgb(0, 0, 0),
      });
    });

    return Buffer.from(await pdfDoc.save());
  }

  private async addFirstPage(page: any, logoImage: any, company: any, user: any) {
    const { width, height } = page.getSize();
    const pdfDoc = await PDFDocument.create();
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const logoDims = { width: 300, height: 300 };
    const centerTextX = width / 2;

    page.drawImage(logoImage, {
      x: centerTextX - logoDims.width / 2,
      y: height - 400,
      width: logoDims.width,
      height: logoDims.height,
    });

    page.drawText(company.CompanyName, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.CompanyName, 25) / 2,
      y: height - 420,
      color: rgb(0, 0, 0),
      size: 25,
    });

    page.drawText(company.Address, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.Address, 25) / 2,
      y: height - 450,
      color: rgb(0, 0, 0),
      size: 25,
    });

    page.drawText(`Uploaded By : ${user.Name}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Uploaded By : ${user.Name}`, 20) / 2,
      y: height - 530,
      color: rgb(0, 0, 0),
      size: 20,
    });

    page.drawText(`Uploaded Date : ${new Date().toLocaleDateString('en-GB')}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Uploaded Date : ${new Date().toLocaleDateString('en-GB')}`, 20) / 2,
      y: height - 560,
      color: rgb(0, 0, 0),
      size: 20,
    });
  }

  async readAuditor(departmentId: string) {
    const auditors = await this.userModel
      .find({ isAuditor: true, UserDepartment: departmentId as any })
      .populate('Department UserDepartment');
    return { status: true, message: 'The Following are the Auditors!', data: auditors };
  }

  async deleteAuditor(id: string) {
    const auditor = await this.userModel.findByIdAndDelete(id);
    if (!auditor) throw new NotFoundException('This Auditor is Not found!');
    return { status: true, message: 'The following Auditor has been Deleted!', data: auditor };
  }

  async deleteAllAuditors(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.userModel.deleteMany({ isAuditor: true });
    if (result.deletedCount === 0) throw new NotFoundException('No Auditors Found to Delete!');
    return { status: true, message: 'All Auditors have been Deleted!', data: result };
  }
}
