import { ListOfForms } from '../schemas/list-of-forms.schema';
import { HydratedDocument } from 'mongoose';

export function ListOfFormsHooks(schema: any) {
  schema.pre('save', async function () {
    const doc = this as HydratedDocument<ListOfForms>;

    if (doc.FormId) return;

    const DepartmentModel = doc.db.model('Department');
    const department = await DepartmentModel
      .findById(doc.Department)
      .populate('Company');

    if (!department) {
      throw new Error('Department not found');
    }

    const documentTypeMap: Record<string, number> = {
      Manuals: 1,
      Procedures: 2,
      SOPs: 3,
      Forms: 4,
    };

    const documentTypeNumber = documentTypeMap[doc.DocumentType];
    if (!documentTypeNumber) {
      throw new Error('Invalid Document Type');
    }

    const latestDocument = await (doc.constructor as any)
      .findOne({
        Department: doc.Department,
        DocumentType: doc.DocumentType,
      })
      .sort({ FormId: -1 })
      .exec();

    let nextNumericPart = 1;

    if (latestDocument?.FormId) {
      const parts = latestDocument.FormId.split('/');
      nextNumericPart = parseInt(parts[3], 10) + 1;
    }

    doc.FormId = `${(department as any).Company.ShortName}/${
      (department as any).ShortName
    }/${documentTypeNumber}/${nextNumericPart
      .toString()
      .padStart(3, '0')}`;
  });
}
