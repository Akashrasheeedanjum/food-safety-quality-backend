import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChangeRequest } from './schemas/change-request.schema';
import { CreateChangeRequestDto, ReviewChangeRequestDto, RejectChangeRequestDto, ApproveChangeRequestDto, DisapproveChangeRequestDto } from './dtos/create-change-request.dto';

@Injectable()
export class ChangeRequestService {
  constructor(
    @InjectModel(ChangeRequest.name) private changeRequestModel: Model<ChangeRequest>,
    @InjectModel('Document') private documentModel: Model<any>,
    @InjectModel('UploadDocuments') private uploadDocumentsModel: Model<any>,
  ) {}

  async create(dto: CreateChangeRequestDto) {
    const changeRequest = new this.changeRequestModel({
      ...dto,
      Department: dto.departmentId,
      UserDepartment: dto.userDepartmentId,
      CreatedBy: dto.createdBy,
    });

    await changeRequest.save();
    return { status: true, message: 'The ChangeRequest is added!', data: changeRequest };
  }

  async findAll(departmentId: string) {
    const requests = await this.changeRequestModel
      .find({ UserDepartment: departmentId })
      .populate('Document Department UserDepartment');
    return { status: true, message: 'The following are ChangeRequests!', data: requests };
  }

  async findById(requestId: string) {
    const request = await this.changeRequestModel
      .findById(requestId)
      .populate('Document Department UserDepartment');
    return { status: true, message: 'The following are ChangeRequests!', data: request };
  }
  async readAllChangeRequest(companyId: string) {
  const changeRequests = await this.changeRequestModel
    .find()
    .populate('Document Department')
    .populate({
      path: 'UserDepartment',
      populate: {
        path: 'Company',
        model: 'Company'
      }
    })
    .exec();
  
  const changeRequestsToSend = changeRequests.filter(request => 
    (request?.UserDepartment as any)?.Company?.equals(companyId)
  );
  
  console.log(new Date().toLocaleString() + ' ' + 'READ ChangeRequest Successfully!');
  return { status: true, message: "The following are ChangeRequests!", data: changeRequestsToSend };
}

async readChangeRequestById(requestId: string) {
  const changeRequest = await this.changeRequestModel
    .findById(requestId)
    .populate('Document Department')
    .populate({
      path: 'UserDepartment',
      populate: {
        path: 'Company',
        model: 'Company'
      }
    })
    .exec();
  
  console.log(new Date().toLocaleString() + ' ' + 'READ ChangeRequest Successfully!');
  return { status: true, message: "The following are ChangeRequests!", data: changeRequest };
}




  async review(dto: ReviewChangeRequestDto) {
    const document = await this.changeRequestModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status !== 'Pending') {
      throw new BadRequestException('Document status is not eligible for review.');
    }

    document.Status = 'Reviewed';
    document.ReviewedBy = dto.reviewBy;
    document.RejectedBy = undefined;
    document.RejectionDate = undefined;
    document.ReviewDate = new Date();

    await document.save();
    return { status: true, message: 'Document reviewed successfully', data: document };
  }

  async reject(dto: RejectChangeRequestDto) {
    const document = await this.changeRequestModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status !== 'Pending' && document.Status !== 'Reviewed') {
      throw new BadRequestException('Document status is not eligible for rejection.');
    }

    document.Status = 'Rejected';
    document.RejectedBy = dto.rejectBy;
    document.ReviewedBy = undefined;
    document.ReviewDate = undefined;
    document.RejectionDate = new Date();
    document.Reason = dto.reason;

    await document.save();
    return { status: true, message: 'Document rejected successfully', data: document };
  }

  async approve(dto: ApproveChangeRequestDto) {
    const document = await this.changeRequestModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status === 'Approved' || document.Status === 'Disapproved' || document.Status === 'Rejected' || document.Status === 'Pending') {
      throw new BadRequestException('Document status is not eligible for approval.');
    }

    const realDoc = document.documentModel === 'Document'
      ? await this.documentModel.findById(document.Document)
      : await this.uploadDocumentsModel.findById(document.Document);

    realDoc.Status = 'Pending';
    realDoc.ApprovalDate = undefined;
    realDoc.DisapprovalDate = undefined;
    realDoc.ReviewDate = undefined;
    realDoc.ReviewedBy = undefined;
    realDoc.RejectedBy = undefined;
    realDoc.ApprovedBy = undefined;
    realDoc.DisapprovedBy = undefined;

    if (document.documentModel === 'Document') {
      await this.documentModel.findByIdAndUpdate(realDoc._id, realDoc);
    } else {
      await this.uploadDocumentsModel.findByIdAndUpdate(realDoc._id, realDoc);
    }

    document.Status = 'Approved';
    document.ApprovedBy = dto.approveBy;
    document.DisapprovedBy = undefined;
    document.DisapprovalDate = undefined;
    document.ApprovalDate = new Date();

    await document.save();
    return { status: true, message: 'Document approved successfully', data: document };
  }

  async disapprove(dto: DisapproveChangeRequestDto) {
    const document = await this.changeRequestModel.findById(dto.documentId);
    if (!document) throw new NotFoundException('Document not found.');

    if (document.Status === 'Approved' || document.Status === 'Disapproved' || document.Status === 'Rejected' || document.Status === 'Pending') {
      throw new BadRequestException('Document status is not eligible for disapproval.');
    }

    document.Status = 'Disapproved';
    document.DisapprovedBy = dto.disapprovedBy;
    document.ApprovedBy = undefined;
    document.ApprovalDate = undefined;
    document.DisapprovalDate = new Date();
    document.Reason = dto.reason;

    await document.save();
    return { status: true, message: 'Document disapproved successfully', data: document };
  }
}
