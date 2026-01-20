import { Model } from 'mongoose';
import { ConductHaccp } from '../schemas/conduct-haccp.schema';

export class ConductHaccpHooks {
  static async generateDocumentId(this: ConductHaccp) {
    // ✅ Only generate on create
    if (!this.isNew || this.DocumentId) return;

    const DepartmentModel = this.model('Department') as Model<any>;

    const department = await DepartmentModel
      .findById(this.Department)
      .populate('Company')
      .exec();

    if (!department) {
      throw new Error('Department not found');
    }

    if (!department.Company) {
      throw new Error('Company not found in Department');
    }

    const documentTypeMap: Record<string, number> = {
      Manuals: 1,
      Procedures: 2,
      SOPs: 3,
      Forms: 4,
    };

    const documentTypeNumber = documentTypeMap[this.DocumentType];
    if (!documentTypeNumber) {
      throw new Error('Invalid Document Type');
    }

    const ConductHaccpModel =
      this.constructor as Model<ConductHaccp>;

    const latestDocument = await ConductHaccpModel
      .findOne(
        { Department: this.Department, DocumentType: this.DocumentType },
        { DocumentId: 1 },
      )
      .sort({ DocumentId: -1 })
      .exec();

    let nextNumericPart = 1;

    if (latestDocument?.DocumentId) {
      const parts = latestDocument.DocumentId.split('/');
      const numericPart = parseInt(parts[3], 10);
      if (!isNaN(numericPart)) {
        nextNumericPart = numericPart + 1;
      }
    }

    this.DocumentId = `${department.Company.ShortName}/${department.ShortName}/${documentTypeNumber}/${nextNumericPart
      .toString()
      .padStart(3, '0')}`;
  }
}
