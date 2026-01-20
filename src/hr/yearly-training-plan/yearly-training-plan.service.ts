// TEST/hr/yearly-training-plan/yearly-training-plan.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { YearlyTrainingPlan, YearlyTrainingPlanDocument } from './schemas/yearly-training-plan.schema';
import { CreateYearlyTrainingPlanDto } from './dtos/create-yearly-training-plan.dto';

@Injectable()
export class YearlyTrainingPlanService {
  constructor(
    @InjectModel(YearlyTrainingPlan.name) private yearlyPlanModel: Model<YearlyTrainingPlanDocument>,
    @InjectModel('Department') private departmentModel: Model<any>,
  ) {}

  async create(createDto: CreateYearlyTrainingPlanDto): Promise<{ status: boolean; message: string; data: YearlyTrainingPlanDocument }> {
    const { departmentId, createdBy, Year, Month } = createDto;

    const department = await this.departmentModel.findById(departmentId).exec();
    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const yearlyPlan = await this.yearlyPlanModel.findOne({ UserDepartment: departmentId, Year }).exec();

    if (yearlyPlan) {
      for (const month of Month) {
        const existingMonth = yearlyPlan.Month.find(m => m.MonthName === month.MonthName);

        if (!existingMonth) {
          yearlyPlan.Month.push(month as any);
        } else {
          month.Trainings.forEach(trainingObj => {
            const trainingExist = existingMonth.Trainings.find(t => t.Training.equals(trainingObj.Training));
            if (trainingExist) {
              trainingExist.WeekNumbers = trainingObj.WeekNumbers;
            } else {
              existingMonth.Trainings.push(trainingObj as any);
            }
          });
        }
      }

      await yearlyPlan.save();
      return { status: true, message: 'The YearlyPlan is updated!', data: yearlyPlan };
    } else {
      const newYearlyPlan = new this.yearlyPlanModel({
        UserDepartment: departmentId,
        Year,
        Month,
        CreatedBy: createdBy,
        CreationDate: new Date(),
      });

      const saved = await newYearlyPlan.save();
      return { status: true, message: 'The YearlyPlan is added!', data: saved };
    }
  }

  async findByDepartment(departmentId: string): Promise<{ status: boolean; message: string; data: YearlyTrainingPlanDocument[] }> {
    const plans = await this.yearlyPlanModel.find({ UserDepartment: departmentId })
      .populate('Month.Trainings.Training')
      .populate('UserDepartment')
      .exec();
    return { status: true, message: 'The following are yearlyPlans!', data: plans };
  }

  async remove(id: string): Promise<{ status: boolean; message: string }> {
    const plan = await this.yearlyPlanModel.findByIdAndDelete(id).exec();
    if (!plan) {
      throw new NotFoundException('This YearlyPlan is Not found!');
    }
    return { status: true, message: 'The Following YearlyPlan has been Deleted!' };
  }

  async removeAll(): Promise<{ status: boolean; message: string }> {
    const result = await this.yearlyPlanModel.deleteMany({}).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('No YearlyPlans Found to Delete!');
    }
    return { status: true, message: 'All YearlyPlans have been deleted!' };
  }
}
