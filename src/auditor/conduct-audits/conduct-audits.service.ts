import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConductAudits } from './schemas/conduct-audits.schema';
import { ChecklistAnswer } from './schemas/checklist-answer.schema';
import { Checklist } from '../create-checklist/schemas/checklist.schema';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import { CreateConductAuditDto } from './dtos/create-conduct-audit.dto';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import axios from 'axios';

@Injectable()
export class ConductAuditsService {
  constructor(
    @InjectModel(ConductAudits.name) private conductAuditsModel: Model<ConductAudits>,
    @InjectModel(ChecklistAnswer.name) private checklistAnswerModel: Model<ChecklistAnswer>,
    @InjectModel(Checklist.name) private checklistModel: Model<Checklist>,
    @InjectModel('User') private userModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async addConductAudit(createDto: CreateConductAuditDto) {
    const requestUser = await this.userModel.findById(createDto.userId).populate('Company Department');
    const checklist = await this.checklistModel.findById(createDto.Checklist);
    let answers = createDto.Answers;

    if (createDto.files && createDto.files.length > 0) {
      for (const fileData of createDto.files) {
        const index = parseInt(fileData.fieldname.split('-')[1]);
        const modifiedPdfBuffer = await this.processPdfWithWatermark(fileData.buffer, requestUser, checklist);
        const uploadResult = await this.cloudinaryService.uploadBuffer(modifiedPdfBuffer);
        answers[index].EvidenceDoc = uploadResult;
      }
    }

    answers = answers.filter(ans => ans !== null);
    const createdAnswers = await this.checklistAnswerModel.create(answers);
    const answersIds = createdAnswers.map(a => a._id);

    const conductAudit = new this.conductAuditsModel({
      Checklist: createDto.Checklist,
      AuditBy: requestUser.Name,
      AuditDate: new Date(),
      Answers: answersIds,
      UserDepartment: requestUser.Department._id,
    });

    await conductAudit.save();
    return { status: true, message: 'ConductAudits added successfully!', data: conductAudit };
  }

  private async processPdfWithWatermark(buffer: Buffer, user: any, checklist: any): Promise<Buffer> {
    const response = await axios.get(user.Company.CompanyLogo, { responseType: 'arraybuffer' });
    const pdfDoc = await PDFDocument.load(buffer);
    const logoImage = Buffer.from(response.data);
    const isJpg = user.Company.CompanyLogo.includes('.jpeg') || user.Company.CompanyLogo.includes('.jpg');
    const pdfLogoImage = isJpg ? await pdfDoc.embedJpg(logoImage) : await pdfDoc.embedPng(logoImage);

    const firstPage = pdfDoc.insertPage(0);
    await this.addFirstPage(firstPage, pdfLogoImage, user.Company, user, checklist.ChecklistId);

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    pdfDoc.getPages().slice(1).forEach(page => {
      const { width, height } = page.getSize();
      const extraSpace = 38;
      page.setSize(width, height + extraSpace);
      page.translateContent(0, -extraSpace);

      page.drawText('Evidence Document', {
        x: width / 2 - helveticaFont.widthOfTextAtSize('Evidence Document', 15) / 2,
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

      page.drawText(`Document ID : ${checklist.ChecklistId}`, {
        x: width - helveticaFont.widthOfTextAtSize(`Document ID : ${checklist.ChecklistId}`, 10) - 20,
        y: height + extraSpace - 12,
        size: 10,
        color: rgb(0, 0, 0),
      });
    });

    return Buffer.from(await pdfDoc.save());
  }

  private async addFirstPage(page: any, logoImage: any, company: any, user: any, documentId: string) {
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

    const fontSize = 25;
    page.drawText(company.CompanyName, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.CompanyName, fontSize) / 2,
      y: height - 420,
      color: rgb(0, 0, 0),
      size: fontSize,
    });

    page.drawText(company.Address, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(company.Address, fontSize) / 2,
      y: height - 450,
      color: rgb(0, 0, 0),
      size: fontSize,
    });

    page.drawText(`Created By : ${user.Name}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Created By : ${user.Name}`, 20) / 2,
      y: height - 530,
      color: rgb(0, 0, 0),
      size: 20,
    });

    page.drawText(`Creation Date : ${new Date().toLocaleDateString('en-GB')}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Creation Date : ${new Date().toLocaleDateString('en-GB')}`, 20) / 2,
      y: height - 560,
      color: rgb(0, 0, 0),
      size: 20,
    });

    page.drawText(`Document ID : ${documentId}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Document ID : ${documentId}`, 20) / 2,
      y: height - 590,
      color: rgb(0, 0, 0),
      size: 20,
    });
  }

  async readConductAudits(departmentId: string) {
    const audits = await this.conductAuditsModel
      .find({ UserDepartment: departmentId as any })
      .populate({ path: 'Checklist', populate: { path: 'Department' } })
      .populate({ path: 'Answers', populate: { path: 'question' } })
      .populate('UserDepartment');
    return { status: true, message: 'The following are ConductAudits!', data: audits };
  }

  async getConductAuditsByChecklistId(checklistId: string, departmentId: string) {
    const audits = await this.conductAuditsModel
      .find({ Checklist: checklistId as any, UserDepartment: departmentId as any })
      .populate({ path: 'Checklist', populate: { path: 'Department' } })
      .populate({ path: 'Answers', populate: { path: 'question' } })
      .populate('UserDepartment');
    if (!audits || audits.length === 0) throw new NotFoundException('Conduct audits not found');
    return { status: true, message: 'The following are ConductAudits!', data: audits };
  }

  async getConductAuditByAuditId(auditId: string) {
    const audit = await this.conductAuditsModel
      .findById(auditId)
      .populate({ path: 'Checklist', populate: { path: 'Department' } })
      .populate({ path: 'Answers', populate: { path: 'question' } })
      .populate('UserDepartment');
    if (!audit) throw new NotFoundException('Conduct audit not found');
    return { status: true, message: 'The following are ConductAudits!', data: audit };
  }

  async deleteConductAudit(id: string) {
    const deleted = await this.conductAuditsModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('ConductAudit not found!');
    return { status: true, message: 'ConductAudit has been deleted!', data: deleted };
  }

  async deleteAllConductAudits(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.conductAuditsModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No ConductAudits Found to Delete!');
    return { status: true, message: 'All ConductAudits have been deleted!', data: result };
  }
}
