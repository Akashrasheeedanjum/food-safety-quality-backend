import { Injectable, NotFoundException, ConflictException, BadRequestException, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import * as CryptoJS from 'crypto-js';
import * as jwt from 'jsonwebtoken';
import { EmailService } from '../../email/email.service';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel('Company') private companyModel: Model<any>,
    @InjectModel('Department') private departmentModel: Model<any>,
    private emailService: EmailService,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<{ status: boolean; message: string; data: UserDocument[] }> {
    const { companyId, departmentId, Users } = createUserDto;

    const company = await this.companyModel.findById(companyId);
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const department = await this.departmentModel.findOne({ _id: departmentId, Company: companyId });
    if (!department) {
      throw new NotFoundException('Department not found or does not belong to the company');
    }

    const addedUsers: UserDocument[] = [];

    for (const user of Users) {
      const existingUser = await this.userModel.findOne({ Company: companyId, UserName: user.UserName });
      if (existingUser) {
        throw new ConflictException(`User ${user.UserName} already exists`);
      }

      const encryptedPassword = CryptoJS.AES.encrypt(user.Password, process.env.PASS_CODE || 'default-secret').toString();

      const newUser = new this.userModel({
        Department: department._id,
        Company: company._id,
        ...user,
        Password: encryptedPassword,
        Tabs: department.Tabs && department.Tabs.length > 0 ? department.Tabs : [],
      });

      const savedUser = await newUser.save();
      addedUsers.push(savedUser);
      // send emails registration 
      try {
    await this.emailService.sendRegistrationEmail(
      newUser.Email,
      newUser.Name,
      newUser.UserName,
      createUserDto.Users[0].Password // Original password before encryption
    );
  } catch (error) {
    console.error('Email sending failed:', error);
    // Don't fail user creation if email fails
  }
    }
     

    return { status: true, message: 'user created successfully', data: addedUsers };
  }

  async getUser(userId: string) {
    const user = await this.userModel
      .findById(userId)
      .populate({ path: 'Department', model: 'Department' })
      .populate({ path: 'Company', model: 'Company' })
      .exec();

    if (!user) {
      throw new NotFoundException(`User document with this ID: ${userId} not found`);
    }

    console.log(`User document with ID: ${userId} retrieved successfully`);
    return { status: true, data: user };
  }

  async getUserByCompany(companyId: string) {
    const users = await this.userModel.find({
      Company: companyId,
      isAuditor: false,
      isMember: false,
      isProcessOwner: false,
      isEmployee: false,
      isTrainer: false,
    })
    .populate({ path: 'Department', model: 'Department' })
    .populate({ path: 'Company', model: 'Company' })
    .exec();

    if (!users) {
      throw new NotFoundException(`User document with ID: ${companyId} not found`);
    }

    console.log(`User document with ID: ${companyId} retrieved successfully`);
    return { status: true, data: users };
  }

  async getUsersByDepartment(departmentId: string) {
    const users = await this.userModel.find({
      Department: departmentId,
      isAuditor: false,
      isMember: false,
      isProcessOwner: false,
      isEmployee: false,
      isTrainer: false,
    })
    .populate({ path: 'Department', model: 'Department' })
    .populate({ path: 'Company', model: 'Company' })
    .exec();

    if (!users) {
      throw new NotFoundException(`User document with ID: ${departmentId} not found`);
    }

    console.log(`User document with ID: ${departmentId} retrieved successfully`);
    return { status: true, data: users };
  }

  async getAllUsers(departmentId: string) {
    const departmentExist = await this.departmentModel.findById(departmentId);
    if (!departmentExist) {
      throw new NotFoundException(`Department document with ID: ${departmentId} not found`);
    }

    const users = await this.userModel
      .find({ isAuditor: false, isMember: false, isProcessOwner: false, isEmployee: false, isTrainer: false })
      .populate({ path: 'Department', model: 'Department' })
      .populate({ path: 'Company', model: 'Company' })
      .exec();

    const totalUsers = await this.userModel.countDocuments();

    if (!users) {
      throw new NotFoundException('User documents not found');
    }

    console.log('User documents retrieved successfully');
    return { status: true, total: totalUsers, data: users };
  }

  async deleteUser(userId: string) {
    const deletedUser = await this.userModel.findByIdAndDelete(userId);
    if (!deletedUser) {
      throw new NotFoundException(`User document with ID: ${userId} not found`);
    }

    console.log(`User document with ID: ${userId} deleted successfully`);
    return { status: true, message: 'User document deleted successfully', data: deletedUser };
  }

  async updateUser(updateData: any) {
    const { userId, ...updates } = updateData;
    const updatedUser = await this.userModel.findByIdAndUpdate(userId, updates, { new: true });

    if (!updatedUser) {
      throw new NotFoundException(`User document with ID: ${userId} not found`);
    }

    console.log(`User document with ID: ${userId} updated successfully`);
    return { status: true, message: 'User document updated successfully', data: updatedUser };
  }

  async assignTabs(userId: string, tabsData: any) {
    const updatedUser = await this.userModel.findById(userId);
    if (!updatedUser) {
      throw new NotFoundException(`User document with ID: ${userId} not found`);
    }

    updatedUser.Tabs = tabsData.Tabs;
    await updatedUser.save();

    console.log(`User document with ID: ${userId} updated successfully`);
    return { status: true, message: 'User document updated successfully', data: updatedUser };
  }

  async userLogin(loginData: any) {
  const user = await this.userModel.findOne({ UserName: loginData.userName });
  if (!user) {
    throw new UnauthorizedException('User not Exist or Wrong Credentials!');
  }

  const storedPasswordHash = CryptoJS.AES.decrypt(user.Password, process.env.PASS_CODE);
  const storedPassword = storedPasswordHash.toString(CryptoJS.enc.Utf8);

  if (storedPassword !== loginData.password) {
    throw new BadRequestException('Wrong Password');
  }

  if (user.isSuspended) {
    throw new ForbiddenException('Access denied!.');
  }

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_CODE, { expiresIn: '2d' });

  let departmentTabs: any[] = [];
  if (user.Department) {
    const dept = await this.departmentModel.findById(user.Department).select('Tabs');
    if (dept && dept.Tabs) {
      departmentTabs = dept.Tabs;
    }
  } else {
    departmentTabs = user.Tabs || [];
  }

  const { Password, ...userData } = user.toObject();
  console.log(`User Logged In: ${user} successfully`);
  return { status: true, message: 'User Logged In successfully', ...userData, Token: accessToken };
}


  async reassignAccess(userId: string) {
    const updatedUser = await this.userModel.findByIdAndUpdate(userId, { $set: { isSuspended: false } });
    if (!updatedUser) {
      throw new NotFoundException(`User with ID: ${userId} not found`);
    }

    console.log(`Access reassigned for user with ID: ${userId}`);
    return { status: true, message: 'Access reassigned successfully', data: updatedUser };
  }

  async suspendUser(userId: string) {
    const suspendedUser = await this.userModel.findByIdAndUpdate(userId, { $set: { isSuspended: true } });
    if (!suspendedUser) {
      throw new NotFoundException(`User with ID: ${userId} not found`);
    }

    console.log(`User with ID: ${userId} suspended temporarily and access reassigned successfully`);
    return { status: true, message: 'User suspended temporarily and access reassigned successfully', data: suspendedUser };
  }

  async changePassword(passwordData: any) {
    const updatedUser = passwordData;
    if (!updatedUser) {
      throw new NotFoundException('User document not found');
    }

    updatedUser.Password = CryptoJS.AES.encrypt(passwordData.Password, process.env.PASS_CODE).toString();

    await this.userModel.findByIdAndUpdate(updatedUser._id, updatedUser);

    console.log('User document updated successfully');
    return { status: true, message: 'User document updated successfully', data: updatedUser };
  }

  // Existing methods for compatibility
  async createBulk(createUserDto: CreateUserDto) {
    return this.createUser(createUserDto);
  }

  async findByCompany(companyId: string): Promise<UserDocument[]> {
    const result = await this.getUserByCompany(companyId);
    return result.data;
  }

  async findByDepartment(departmentId: string): Promise<UserDocument[]> {
    const result = await this.getUsersByDepartment(departmentId);
    return result.data;
  }

  async findOne(id: string): Promise<UserDocument> {
    const result = await this.getUser(id);
    return result.data;
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find()
      .populate('Company')
      .populate('Department')
      .exec();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserDocument> {
    const updateData = { userId: id, ...updateUserDto };
    if (updateUserDto.Password) {
      updateData.Password = CryptoJS.AES.encrypt(updateUserDto.Password, process.env.PASS_CODE || 'default-secret').toString();
    }
    const result = await this.updateUser(updateData);
    return result.data;
  }

  async remove(id: string): Promise<void> {
    await this.deleteUser(id);
  }
}
