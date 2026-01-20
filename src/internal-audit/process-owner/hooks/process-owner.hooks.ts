import { Model } from 'mongoose';
import { ProcessOwner, ProcessOwnerDocument } from '../schemas/process-owner.schema';

export class ProcessOwnerHooks {
  static async generateProcessCode(
    this: ProcessOwnerDocument,
    next: (err?: Error) => void,
  ) {
    try {
      if (!this.isNew || this.ProcessCode) {
        return next();
      }

      // ✅ Properly typed model
      const ProcessOwnerModel =
        this.constructor as Model<ProcessOwnerDocument>;

      const latestProcess = await ProcessOwnerModel
        .findOne({}, { ProcessCode: 1 })
        .sort({ ProcessCode: -1 })
        .exec();

      let nextNumericPart = 1;

      if (latestProcess?.ProcessCode) {
        const numericPart = parseInt(
          latestProcess.ProcessCode.slice(1),
          10,
        );
        nextNumericPart = numericPart + 1;
      }

      this.ProcessCode =
        'P' + nextNumericPart.toString().padStart(3, '0');

      next();
    } catch (error) {
      next(error as Error);
    }
  }
}
