import { Model } from 'mongoose';
import { HaccpTeamDocument } from '../schemas/haccp-team.schema';

export class HaccpTeamHooks {
  static async generateDocumentId(
    this: HaccpTeamDocument,
    next: (err?: Error) => void,
  ) {
    try {
      if (!this.isNew || this.DocumentId) {
        return next();
      }

      // Department model (typed as Model<any> because it's external)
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

      const documentTypeNumberMap: Record<string, number> = {
        Manuals: 1,
        Procedures: 2,
        SOPs: 3,
        Forms: 4,
      };

      const documentTypeNumber =
        documentTypeNumberMap[this.DocumentType];

      if (!documentTypeNumber) {
        throw new Error('Invalid Document Type');
      }

      const HaccpTeamModel =
        this.constructor as Model<HaccpTeamDocument>;

      const latestDocument = await HaccpTeamModel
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

      next();
    } catch (error) {
      next(error as Error);
    }
  }
}
