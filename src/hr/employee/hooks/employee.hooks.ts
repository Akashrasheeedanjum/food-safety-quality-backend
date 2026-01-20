import { Model } from 'mongoose';
import { EmployeeDocument } from '../schemas/employee.schema';

export class EmployeeHooks {
  static async generateEmployeeId(this: EmployeeDocument) {
    // Generate UserId
    if (!this.UserId) {
      const employeeModel =
        this.model('Employee') as Model<EmployeeDocument>;

      const latestEmployee = await employeeModel
        .findOne({}, { UserId: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestEmployee?.UserId) {
        const numericPart = Number(
          latestEmployee.UserId.replace('E', ''),
        );
        if (!isNaN(numericPart)) {
          nextNumber = numericPart + 1;
        }
      }

      this.UserId = `E${nextNumber
        .toString()
        .padStart(3, '0')}`;
    }

    // Set CreationDate
    if (!this.CreationDate) {
      this.CreationDate = new Date();
    }
  }
}
