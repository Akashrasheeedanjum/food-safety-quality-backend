import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Document } from './schemas/document.schema';
import { CreateDocumentDto, UpdateDocumentDto, ReviewDocumentDto, RejectDocumentDto, ApproveDocumentDto, DisapproveDocumentDto } from './dtos/create-document.dto';

@Injectable()
export class DocumentService {
  constructor(
    @InjectModel(Document.name) private documentModel: Model<Document>,
  ) {}

  async create(dto: CreateDocumentDto) {
    const document = new this.documentModel({
      ...dto,
      Department: dto.departmentId,
      UserDepartment: dto.userDepartmentId,
      CreatedBy: dto.createdBy,
    });

    await document.save();
    return { status: true, message: 'Document created successfully', document };
  }

  async findAll(departmentId: string) {
    const documents = await this.documentModel
      .find({ UserDepartment: departmentId })
      .populate('Department UserDepartment');
    return { status: true, message: 'Documents fetched successfully', data: documents };
  }

  async findById(documentId: string) {
    const documents = await this.documentModel
      .findById(documentId)
      .populate('Department UserDepartment');
    const totalCollections = await this.documentModel.countDocuments();
    return { status: true, message: 'Documents fetched successfully', totaldocuments: totalCollections, data: documents };
  }

  async update(dto: UpdateDocumentDto) {
    const document = await this.documentModel.findById(dto._id);
    if (!document) throw new NotFoundException('Document not found');

    const fieldsToExclude = ['DocumentId', 'CreationDate', 'ReviewedBy', 'CreatedBy', 'ApprovedBy', 'ApprovalDate', 'Reason', 'Status'];
    fieldsToExclude.forEach(field => delete dto[field]);

    dto.RevisionNo += 1;
    Object.assign(document, {
      ...dto,
      UpdationDate: new Date(),
      Status: 'Pending',
      ApprovalDate: undefined,
      ApprovedBy: undefined,
      DisapprovalDate: undefined,
      DisapprovedBy: undefined,
      ReviewDate: undefined,
      ReviewedBy: undefined,
      RejectedBy: undefined,
      RejectionDate: undefined,
      Reason: undefined,
    });

    await document.save();
    return { status: true, message: 'The Document is updated!', data: document };
  }

  async review(dto: ReviewDocumentDto) {
    const document = await this.documentModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status !== 'Pending') {
      throw new BadRequestException('Document status is not eligible for review.');
    }

    document.Status = 'Reviewed';
    document.ReviewedBy = dto.reviewedBy;
    document.RejectedBy = '';
    document.RejectionDate = undefined;
    document.ReviewDate = new Date();

    await document.save();
    return { status: true, message: 'Document reviewed successfully', data: document };
  }

  async reject(dto: RejectDocumentDto) {
    const document = await this.documentModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status !== 'Pending') {
      throw new BadRequestException('Document status is not eligible for rejection.');
    }

    document.Status = 'Rejected';
    document.RejectedBy = dto.rejectedBy;
    document.ReviewedBy = '';
    document.ReviewDate = undefined;
    document.RejectionDate = new Date();
    document.Reason = dto.reason;

    await document.save();
    return { status: true, message: 'Document rejected successfully', data: document };
  }

  async approve(dto: ApproveDocumentDto) {
    const document = await this.documentModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status === 'Approved' || document.Status === 'Disapproved' || document.Status === 'Rejected' || document.Status === 'Pending') {
      throw new BadRequestException('Document status is not eligible for approval.');
    }

    document.Status = 'Approved';
    document.ApprovedBy = dto.approvedBy;
    document.DisapprovedBy = undefined;
    document.DisapprovalDate = undefined;
    document.ApprovalDate = new Date();

    await document.save();
    return { status: true, message: 'Document approved successfully', data: document };
  }

  async disapprove(dto: DisapproveDocumentDto) {
    const document = await this.documentModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status === 'Approved' || document.Status === 'Disapproved' || document.Status === 'Rejected' || document.Status === 'Pending') {
      throw new BadRequestException('Document status is not eligible for disapproval.');
    }

    document.Status = 'Disapproved';
    document.DisapprovedBy = dto.disapprovedBy;
    document.ApprovedBy = '';
    document.ApprovalDate = undefined;
    document.DisapprovalDate = new Date();
    document.Reason = dto.reason;

    await document.save();
    return { status: true, message: 'Document disapproved successfully', data: document };
  }
}
