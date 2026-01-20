import { Model } from 'mongoose';
import { CompanyDocument } from '../schemas/company.schema';

export class CompanyHooks {
  // Pre-save hook to generate CompanyId
  static async generateCompanyId(this: CompanyDocument) {
    if (!this.CompanyId) {
      // Cast to Mongoose Model for proper typing
      const companyModel = this.model('Company') as Model<CompanyDocument>;

      // Get the latest Company
      const latestCompany = await companyModel
        .findOne({}, { CompanyId: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestCompany?.CompanyId) {
        const numericPart = parseInt(latestCompany.CompanyId.replace('C', ''), 10);
        if (!isNaN(numericPart)) {
          nextNumber = numericPart + 1;
        }
      }

      // Set new CompanyId
      this.CompanyId = `C${nextNumber.toString().padStart(3, '0')}`;
    }
  }
}
