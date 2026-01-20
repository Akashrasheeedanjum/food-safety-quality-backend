import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HaccpTeam } from './schemas/haccp-team.schema';
import { TeamMember } from './schemas/team-member.schema';
import { CreateHaccpTeamDto } from './dtos/create-haccp-team.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import axios from 'axios';

@Injectable()
export class HaccpTeamService {
  constructor(
    @InjectModel(HaccpTeam.name) private haccpTeamModel: Model<HaccpTeam>,
    @InjectModel(TeamMember.name) private teamMemberModel: Model<TeamMember>,
    @InjectModel('User') private userModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async createHaccpTeam(createDto: CreateHaccpTeamDto) {
    const requestUser = await this.userModel.findById(createDto.userId).populate('Company Department');

    const createdTeam = new this.haccpTeamModel({
      DocumentType: createDto.DocumentType,
      teamName: createDto.teamName,
      Department: createDto.Department,
      UserDepartment: requestUser.Department._id,
      CreatedBy: requestUser.Name,
      CreationDate: new Date(),
    });
    await createdTeam.save();

    // Process PDF files
    if (createDto.files && createDto.files.length > 0) {
      for (const fileData of createDto.files) {
        const index = parseInt(fileData.fieldname.split('-')[1]);
        const modifiedPdf = await this.processPdfWithWatermark(fileData.buffer, requestUser, createdTeam, 0);
        const uploadResult = await this.cloudinaryService.uploadBuffer(modifiedPdf);
        createDto.TeamMembers[index].Document = uploadResult;
      }
    }

    // Create team members
    const membersIds = await Promise.all(
      createDto.TeamMembers.map(async (member) => {
        const addedUser = new this.teamMemberModel({ ...member });
        await addedUser.save();
        return addedUser._id;
      })
    );

    await this.haccpTeamModel.findByIdAndUpdate(createdTeam._id, { TeamMembers: membersIds }, { new: true });
    return { status: true, message: 'HACCP Team document created successfully', data: createdTeam };
  }

  private async processPdfWithWatermark(buffer: Buffer, user: any, team: any, revisionNo: number): Promise<Buffer> {
    const response = await axios.get(user.Company.CompanyLogo, { responseType: 'arraybuffer' });
    const pdfDoc = await PDFDocument.load(buffer);
    const logoImage = Buffer.from(response.data);
    const isJpg = user.Company.CompanyLogo.includes('.jpeg') || user.Company.CompanyLogo.includes('.jpg');
    const pdfLogoImage = isJpg ? await pdfDoc.embedJpg(logoImage) : await pdfDoc.embedPng(logoImage);

    const firstPage = pdfDoc.insertPage(0);
    await this.addFirstPage(firstPage, pdfLogoImage, user.Company, user, team.DocumentId, revisionNo);

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    pdfDoc.getPages().slice(1).forEach(page => {
      const { width, height } = page.getSize();
      const extraSpace = 24;
      page.setSize(width, height + extraSpace);
      page.translateContent(0, -extraSpace);

      page.drawText('HACCP Team Member Document', {
        x: width / 2 - helveticaFont.widthOfTextAtSize('HACCP Team Member Document', 15) / 2,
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

      page.drawText(`Document ID : ${team.DocumentId}`, {
        x: width - helveticaFont.widthOfTextAtSize(`Document ID : ${team.DocumentId}`, 10) - 20,
        y: height + extraSpace - 12,
        size: 10,
        color: rgb(0, 0, 0),
      });

      page.drawText(`Revision No : ${revisionNo}`, {
        x: width - helveticaFont.widthOfTextAtSize(`Revision No : ${revisionNo}`, 10) - 20,
        y: height + extraSpace - 24,
        size: 10,
        color: rgb(0, 0, 0),
      });
    });

    return Buffer.from(await pdfDoc.save());
  }

  private async addFirstPage(page: any, logoImage: any, company: any, user: any, documentId: string, revisionNo: number) {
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

    page.drawText(`Revision No : ${revisionNo}`, {
      x: centerTextX - helveticaFont.widthOfTextAtSize(`Revision No : ${revisionNo}`, 20) / 2,
      y: height - 620,
      color: rgb(0, 0, 0),
      size: 20,
    });
  }

  async getAllHaccpTeams(departmentId: string) {
    const teams = await this.haccpTeamModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department')
      .populate('UserDepartment')
      .populate('TeamMembers');
    return { status: true, data: teams };
  }

  async getApprovedHaccpTeams(departmentId: string) {
    const teams = await this.haccpTeamModel
      .find({ UserDepartment: departmentId as any, Status: 'Approved' })
      .populate('Department')
      .populate('UserDepartment')
      .populate('TeamMembers');
    return { status: true, data: teams };
  }

  async getHaccpTeam(teamId: string) {
    const team = await this.haccpTeamModel
      .findById(teamId)
      .populate('UserDepartment')
      .populate('Department')
      .populate('TeamMembers');
    if (!team) throw new NotFoundException(`HACCP Team document with ID: ${teamId} not found`);
    return { status: true, data: team };
  }

  async deleteHaccpTeam(teamId: string) {
    const deletedTeam = await this.haccpTeamModel.findByIdAndDelete(teamId);
    if (!deletedTeam) throw new NotFoundException(`HACCP Team document with ID: ${teamId} not found`);
    
    // Delete team members
    for (const memberId of deletedTeam.TeamMembers) {
      await this.teamMemberModel.findByIdAndDelete(memberId);
    }
    
    return { status: true, message: 'HACCP Team document deleted successfully', data: deletedTeam };
  }

  async deleteAllHaccpTeams(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.haccpTeamModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No HACCP Team documents found to delete!');
    return { status: true, message: 'All HACCP Team documents have been deleted!', data: result };
  }

  async approveHaccpTeam(id: string, approvedBy: string) {
    const team = await this.haccpTeamModel.findById(id);
    if (!team) throw new NotFoundException('HaccpTeam not found');
    if (team.Status === 'Approved') throw new BadRequestException('HaccpTeam is already approved');

    team.ApprovalDate = new Date();
    team.Status = 'Approved';
    team.ApprovedBy = approvedBy;
    team.DisapprovalDate = undefined;
    team.DisapprovedBy = undefined;
    team.Reason = undefined;

    const updated = await this.haccpTeamModel.findByIdAndUpdate(team._id, team, { new: true });
    return { status: true, message: 'The HaccpTeam has been marked as approved.', data: updated };
  }

  async disapproveHaccpTeam(id: string, disapprovedBy: string, reason: string) {
    const team = await this.haccpTeamModel.findById(id);
    if (!team) throw new NotFoundException('HaccpTeam not found');
    if (team.Status === 'Approved') throw new BadRequestException('HaccpTeam is already approved');

    team.DisapprovalDate = new Date();
    team.Status = 'Disapproved';
    team.Reason = reason;
    team.DisapprovedBy = disapprovedBy;
    team.ApprovalDate = undefined;
    team.ApprovedBy = undefined;

    const updated = await this.haccpTeamModel.findByIdAndUpdate(team._id, team, { new: true });
    return { status: true, message: 'The HaccpTeam has been marked as disapproved.', data: updated };
  }
}
