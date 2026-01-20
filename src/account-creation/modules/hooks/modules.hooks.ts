import { Model } from 'mongoose';
import { ModuleDocument } from '../schemas/modules.schema';

export class ModuleHooks {
  static async generateModuleId(this: ModuleDocument) {
    if (!this.ModuleId) {
      // Cast this.model to proper Mongoose Model type
      const moduleModel = this.model('Module') as Model<ModuleDocument>;

      // Find the latest Module
      const latestModule = await moduleModel
        .findOne({}, { ModuleId: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestModule?.ModuleId) {
        const numericPart = parseInt(latestModule.ModuleId.replace('M', ''), 10);
        if (!isNaN(numericPart)) nextNumber = numericPart + 1;
      }

      // Assign new ModuleId
      this.ModuleId = `M${nextNumber.toString().padStart(3, '0')}`;
    }
  }
}
