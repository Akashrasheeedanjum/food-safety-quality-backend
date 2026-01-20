import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ProcessOwner } from './schemas/process-owner.schema';
import { CreateProcessOwnerDto } from './dtos/create-process-owner.dto';
import { EmailService } from '../../email/email.service';
import * as CryptoJS from 'crypto-js';

@Injectable()
export class ProcessOwnerService {
  constructor(
    @InjectModel(ProcessOwner.name) private processOwnerModel: Model<ProcessOwner>,
    @InjectModel('User') private userModel: Model<any>,
    private emailService: EmailService,
  ) {}

  async addProcess(createDto: CreateProcessOwnerDto) {
    const userNameExist = await this.userModel.findOne({ UserName: createDto.ProcessOwner.UserName });
    if (userNameExist) {
      throw new BadRequestException('UserName already exists!');
    }

    const newUser = new this.userModel({
      ...createDto.ProcessOwner,
      UserDepartment: createDto.departmentId,
      Department: createDto.departmentId,
      Company: createDto.companyId,
      isProcessOwner: !createDto.deputyOwner,
      isDeputyOwner: !!createDto.deputyOwner,
      CreatedBy: createDto.userId,
      CreationDate: new Date(),
      Password: CryptoJS.AES.encrypt(createDto.ProcessOwner.Password, process.env.PASS_CODE).toString(),
    });

    await newUser.save();

    const processOwner = new this.processOwnerModel({
      ProcessName: createDto.ProcessName,
      Activities: createDto.Activities,
      CriticalAreas: createDto.CriticalAreas,
      ShiftBreaks: createDto.ShiftBreaks,
      SpecialInstructions: createDto.SpecialInstructions,
      ProcessRiskAssessment: createDto.ProcessRiskAssessment,
      Reason: createDto.Reason,
      Department: createDto.Department,
      ProcessOwner: newUser._id,
      CreatedBy: createDto.userId,
      CreationDate: new Date(),
      UserDepartment: createDto.departmentId,
    });

    await processOwner.save();

    // Send email
    const emailBody = `Dear ${newUser.Name},

Your account has been created successfully.

Username: ${createDto.ProcessOwner.UserName}
Password: ${createDto.ProcessOwner.Password}

Please login and change your password.

Best regards`;

    try {
      await this.emailService.sendEmail(newUser.Email, 'Registration Confirmation', emailBody);
    } catch (error) {
      console.error('Email sending failed:', error);
    }

    return { status: true, message: 'The Process Owner is added!', data: processOwner };
  }

  async readProcess(departmentId: string) {
    const processOwners = await this.processOwnerModel
      .find({ UserDepartment: departmentId as any })
      .populate('Department UserDepartment ProcessOwner');
    return { status: true, message: 'The Following are ProcessOwner!', data: processOwners };
  }

  async deleteProcess(processId: string) {
    const processOwner = await this.processOwnerModel.findByIdAndDelete(processId);
    if (!processOwner) throw new NotFoundException('This ProcessOwner is Not found!');
    await this.userModel.findByIdAndDelete(processOwner.ProcessOwner);
    return { status: true, message: 'The Following ProcessOwner has been Deleted!', data: processOwner };
  }

  async deleteAllProcesses(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.processOwnerModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No processOwner Found to Delete!');
    return { status: true, message: 'All processOwner have been Deleted!', data: result };
  }
}
