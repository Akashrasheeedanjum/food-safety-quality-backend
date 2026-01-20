import { ChecklistDocument } from '../schemas/checklist.schema';
import { DepartmentDocument } from '../../../account-creation/department/schemas/department.schema';

export class ChecklistHooks {
  static async generateChecklistId(this: ChecklistDocument) {
    if (!this.isNew || this.ChecklistId) return;

    const DepartmentModel = this.model('Department');
    const department = await DepartmentModel.findById(this.Department).populate('Company');

    if (!department) throw new Error('Department not found');

    const documentTypeNumber: Record<string, number> = {
      Manuals: 1,
      Procedures: 2,
      SOPs: 3,
      Forms: 4,
    };

    const typeNumber = documentTypeNumber[this.DocumentType];
    if (!typeNumber) throw new Error('Invalid Document Type');

    const latestChecklist = await (this.constructor as any)
      .findOne(
        { Department: this.Department, DocumentType: this.DocumentType },
        { ChecklistId: 1 }
      )
      .sort({ ChecklistId: -1 })
      .exec();

    let nextNumber = 1;

    if (latestChecklist?.ChecklistId) {
      const parts = latestChecklist.ChecklistId.split('/');
      const numericPart = parseInt(parts[3], 10);
      if (!isNaN(numericPart)) nextNumber = numericPart + 1;
    }

    this.ChecklistId = `${(department as any).Company.ShortName}/${(department as any).ShortName}/${typeNumber}/${nextNumber.toString().padStart(3, '0')}`;
  }
}
