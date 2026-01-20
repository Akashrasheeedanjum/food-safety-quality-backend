import { Model } from 'mongoose';
import { SupplierDocument } from '../schemas/supplier.schema';

export class SupplierHooks {
  static async generateSupplierCode(this: SupplierDocument) {
    // Generate SupplierCode
    if (!this.SupplierCode) {
      const supplierModel =
        this.model('Supplier') as Model<SupplierDocument>;

      const latestSupplier = await supplierModel
        .findOne({}, { SupplierCode: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestSupplier?.SupplierCode) {
        const numericPart = Number(
          latestSupplier.SupplierCode.replace('S', ''),
        );
        if (!isNaN(numericPart)) {
          nextNumber = numericPart + 1;
        }
      }

      this.SupplierCode = `S${nextNumber
        .toString()
        .padStart(3, '0')}`;
    }

    // Set CreationDate
    if (!this.CreationDate) {
      this.CreationDate = new Date();
    }
  }
}
