// TEST/hr/monthly-training-plan/monthly-training-plan.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MonthlyTrainingPlan, MonthlyTrainingPlanDocument } from './schemas/monthly-training-plan.schema';
import { CreateMonthlyTrainingPlanDto, AssignEmployeeDto, UpdateTrainingStatusDto } from './dtos/create-monthly-training-plan.dto';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';

@Injectable()
export class MonthlyTrainingPlanService {
  constructor(
    @InjectModel(MonthlyTrainingPlan.name) private monthlyPlanModel: Model<MonthlyTrainingPlanDocument>,
    @InjectModel('User') private userModel: Model<any>,
    @InjectModel('Training') private trainingModel: Model<any>,
    @InjectModel('YearlyTrainingPlan') private yearlyPlanModel: Model<any>,
    @InjectModel('Employee') private employeeModel: Model<any>,
    @InjectModel('Department') private departmentModel: Model<any>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(createDto: CreateMonthlyTrainingPlanDto): Promise<{ Status: boolean; message: string; data: MonthlyTrainingPlanDocument }> {
    const { departmentId, Trainer, Training, Year, Month, createdBy, ...planData } = createDto;

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const trainerExist = await this.userModel.findById(Trainer).exec();
    const trainingExist = await this.trainingModel.findById(Training).exec();
    const yearlyPlan = await this.yearlyPlanModel.findOne({ Year, UserDepartment: departmentId }).exec();

    if (!yearlyPlan) {
      throw new NotFoundException(`This Year ${Year} does not exist`);
    }

    const monthExists = yearlyPlan.Month.some(month => month.MonthName === Month);
    if (!monthExists) {
      throw new NotFoundException(`The selected month ${Month} does not exist in the yearly plan for ${Year}`);
    }

      if (!trainerExist || !trainingExist) {
      const errorMessage: string[] = [];
      if (!trainerExist) errorMessage.push('Trainer not found');
      if (!trainingExist) errorMessage.push('Training not found');
      throw new NotFoundException(errorMessage.join(' and '));
    }



    const monthlyPlan = new this.monthlyPlanModel({
      ...planData,
      Trainer,
      Training,
      Year,
      Month,
      UserDepartment: departmentId,
      CreatedBy: createdBy,
      CreationDate: new Date(),
    });

    const saved = await monthlyPlan.save();
    return { Status: true, message: 'The MonthlyPlan is added!', data: saved };
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: MonthlyTrainingPlanDocument[] }> {
    const plans = await this.monthlyPlanModel.find({ UserDepartment: departmentId })
      .populate('Training Trainer Employee YearlyTrainingPlan UserDepartment')
      .exec();
    return { status: true, message: 'The Following are Monthlyplans!', data: plans };
  }

  async assignEmployee(assignDto: AssignEmployeeDto): Promise<{ status: boolean; message: string }> {
    const { employeeIds, monthlyId } = assignDto;

    const monthlyPlan = await this.monthlyPlanModel.findById(monthlyId).exec();
    if (!monthlyPlan) {
      throw new NotFoundException(`${monthlyId} MonthlyPlan not found!`);
    }

    if (!Array.isArray(employeeIds)) {
      throw new BadRequestException('Employee IDs should be provided as an array!');
    }

    const employees = await this.employeeModel.find({ _id: { $in: employeeIds } }).exec();
    const foundEmployeeIds = employees.map(emp => emp._id.toString());
    const notFoundEmployeeIds = employeeIds.filter(id => !foundEmployeeIds.includes(id));

    let message = '';
    if (notFoundEmployeeIds.length > 0) {
      message += `Employee ID not found: ${notFoundEmployeeIds.join(', ')}. `;
    }

    const newEmployeeIds = foundEmployeeIds.filter(id => !monthlyPlan.Employee.includes(id));

    if (newEmployeeIds.length > 0) {
      await this.employeeModel.updateMany({ _id: { $in: newEmployeeIds } }, { $set: { Assigned: true } }).exec();
      newEmployeeIds.forEach(employeeId => monthlyPlan.Employee.push(employeeId as any));
      monthlyPlan.Assigned = true;
      await monthlyPlan.save();
      message += `Employees assigned successfully: ${newEmployeeIds.join(', ')}. `;
    }

    if (message === '') {
      message = 'No new employees to assign.';
    }

    return { status: true, message };
  }

  async updateTrainingStatus(updateDto: UpdateTrainingStatusDto[]): Promise<{ status: boolean; message: string }> {
    for (const data of updateDto) {
      const employee = await this.employeeModel.findById(data.EmployeeId).exec();
      if (!employee) {
        throw new NotFoundException('Employee ID not found');
      }

      const monthlyPlan = await this.monthlyPlanModel.findById(data.trainingId).exec();
      if (!monthlyPlan) {
        throw new NotFoundException('MonthlyPlan ID not found');
      }

      const existingIndex = employee.EmployeeData.findIndex(ed => ed.Training.toString() === data.trainingId);

      if (existingIndex !== -1) {
        employee.EmployeeData[existingIndex].Marks = data.Marks;
        employee.EmployeeData[existingIndex].IsPass = data.IsPass;
        employee.EmployeeData[existingIndex].IsPresent = data.IsPresent;
        employee.EmployeeData[existingIndex].Remarks = data.Remarks;
        employee.EmployeeData[existingIndex].EmployeeResultStatus = 'Active';
        if (data.IsPass) employee.TrainingStatus = 'Trained';
      } else {
        employee.EmployeeData.push({
          Training: data.trainingId,
          EmployeeResultStatus: 'Active',
          Marks: data.Marks,
          Remarks: data.Remarks,
          IsPresent: data.IsPresent,
          IsPass: data.IsPass,
        });
        if (data.IsPass) employee.TrainingStatus = 'Trained';
      }

      monthlyPlan.TrainingResultStatus = 'Conducted';
      monthlyPlan.ActualDate = new Date();

      await monthlyPlan.save();
      await employee.save();
    }

    return { status: true, message: 'Success' };
  }

  async uploadImages(planId: string, files: Express.Multer.File[]): Promise<{ status: boolean; message: string }> {
    const monthlyPlan = await this.monthlyPlanModel.findById(planId).exec();
    if (!monthlyPlan) {
      throw new NotFoundException('MonthlyPlan ID not found');
    }

    const imageLinks = await Promise.all(files.map(file => this.cloudinaryService.uploadFile(file)));
    monthlyPlan.Images = imageLinks;
    await monthlyPlan.save();

    return { status: true, message: 'Success' };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const plan = await this.monthlyPlanModel.findByIdAndDelete(id).exec();
    if (!plan) {
      throw new NotFoundException('This MonthlyPlan is Not found!');
    }
    return { status: true, message: 'The Following MonthlyPlan has been Deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.monthlyPlanModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No MonthlyPlans Found to Delete!');
    }
    return { status: true, message: 'All monthlyPlans have been deleted!' };
  }
}
