import { Model } from 'mongoose';
import { DepartmentDocument } from '../schemas/department.schema';

export class DepartmentHooks {
  static async generateDepartmentId(this: DepartmentDocument) {
    if (!this.DepartmentId) {
      // Cast this.model to proper Mongoose Model type
      const departmentModel = this.model('Department') as Model<DepartmentDocument>;

      // Find the latest Department
      const latestDepartment = await departmentModel
        .findOne({}, { DepartmentId: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestDepartment?.DepartmentId) {
        const numericPart = parseInt(latestDepartment.DepartmentId.replace('D', ''), 10);
        if (!isNaN(numericPart)) nextNumber = numericPart + 1;
      }

      // Assign new DepartmentId
      this.DepartmentId = `D${nextNumber.toString().padStart(3, '0')}`;
    }
  }
}
