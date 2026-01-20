import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ListOfForms } from './schemas/list-of-forms.schema';
import { Question } from './schemas/list-of-forms.schema';
import { CreateListOfFormsDto, UpdateListOfFormsDto, SendFormDto, ReviewFormDto, RejectFormDto, ApproveFormDto, DisapproveFormDto } from './dtos/create-list-of-forms.dto';

@Injectable()
export class ListOfFormsService {
  constructor(
    @InjectModel(ListOfForms.name) private listOfFormsModel: Model<ListOfForms>,
    @InjectModel(Question.name) private questionModel: Model<Question>,
  ) {}

  async create(dto: CreateListOfFormsDto) {
    const createdQuestions = await this.questionModel.create(dto.questions);
    const questionsIds = createdQuestions.map(q => q._id);

    const form = new this.listOfFormsModel({
      ...dto,
      Department: dto.departmentId,
      UserDepartment: dto.userDepartmentId,
      CreatedBy: dto.createdBy,
      questions: questionsIds,
    });

    await form.save();
    return { status: true, message: 'Form created successfully', form };
  }

  async findById(formId: string) {
    const form = await this.listOfFormsModel
      .findById(formId)
      .populate('Department UserDepartment')
      .populate('questions');
    if (!form) throw new NotFoundException('Form not found');
    return { status: true, form };
  }

  async findAll(departmentId: string) {
    const forms = await this.listOfFormsModel
      .find({ UserDepartment : departmentId as any})
      .populate('Department UserDepartment')
      .populate('questions');
    return { status: true, forms };
  }

  async findFormsToFill(departmentId: string) {
    const forms = await this.listOfFormsModel
      .find({ Status: 'Approved' })
      .populate('Department UserDepartment')
      .populate('questions');

    const formsToSend = forms.filter(form => 
      form.SendToDepartments.some(dept => dept.toString() === departmentId)
    );
    return { status: true, forms: formsToSend };
  }

  async update(dto: UpdateListOfFormsDto) {
    const form = await this.listOfFormsModel.findById(dto._id);
    if (!form) throw new NotFoundException('Form not found');

    const createdQuestions = await this.questionModel.create(
      dto.questions.map(({ _id, ...question }) => question)
    );
    const questionsIds = createdQuestions.map(q => q._id);

    Object.assign(form, {
      ...dto,
      questions: questionsIds,
      RevisionNo: dto.RevisionNo + 1,
      UpdationDate: new Date(),
      RejectedBy: undefined,
      RejectionDate: undefined,
      ApprovedBy: undefined,
      ApprovalDate: undefined,
      DisapprovalDate: undefined,
      DisapprovedBy: undefined,
      ReviewDate: undefined,
      ReviewedBy: undefined,
      Reason: undefined,
      Status: 'Pending',
    });

    await form.save();
    return { status: true, message: 'Form updated successfully', form };
  }

  async sendForm(dto: SendFormDto) {
    const form = await this.listOfFormsModel.findById(dto._id);
    if (!form) throw new NotFoundException('Form not found');

    Object.assign(form, dto);
    await form.save();
    return { status: true, message: 'Form updated successfully', form };
  }

  async review(dto: ReviewFormDto) {
    const form = await this.listOfFormsModel.findById(dto.formId);
    if (!form) throw new NotFoundException('Form not found.');
    if (form.Status !== 'Pending') {
      throw new BadRequestException('Form status is not eligible for review.');
    }

    form.Status = 'Reviewed';
    form.ReviewedBy = dto.reviewedBy;
    form.RejectedBy = undefined;
    form.RejectionDate = undefined;
    form.ReviewDate = new Date();

    await form.save();
    return { status: true, message: 'Form reviewed successfully', data: form };
  }

  async reject(dto: RejectFormDto) {
    const form = await this.listOfFormsModel.findById(dto.formId);
    if (!form) throw new NotFoundException('Form not found.');
    if (form.Status !== 'Pending' && form.Status !== 'Reviewed') {
      throw new BadRequestException('Form status is not eligible for rejection.');
    }

    form.Reason = dto.reason;
    form.RejectionDate = new Date();
    form.ReviewDate = undefined;
    form.ReviewedBy = undefined;
    form.Status = 'Rejected';
    form.RejectedBy = dto.rejectedBy;

    await form.save();
    return { status: true, message: 'Form rejected successfully', data: form };
  }

  async approve(dto: ApproveFormDto) {
    const form = await this.listOfFormsModel.findById(dto.id);
    if (!form) throw new NotFoundException('Form not found.');

    form.Status = 'Approved';
    form.ApprovedBy = dto.approvedBy;
    form.DisapprovedBy = undefined;
    form.DisapprovalDate = undefined;
    form.ApprovalDate = new Date();

    await form.save();
    return { status: true, message: 'Form approved successfully', data: form };
  }

  async disapprove(dto: DisapproveFormDto) {
    const form = await this.listOfFormsModel.findById(dto.formId);
    if (!form) throw new NotFoundException('Form not found.');

    form.DisapprovalDate = new Date();
    form.Status = 'Disapproved';
    form.Reason = dto.reason;
    form.ApprovalDate = undefined;
    form.ApprovedBy = undefined;
    form.DisapprovedBy = dto.disapprovedBy;

    await form.save();
    return { status: true, message: 'Form disapproved successfully', data: form };
  }
}
