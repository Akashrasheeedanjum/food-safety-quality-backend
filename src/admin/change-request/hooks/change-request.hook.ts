import { Model } from 'mongoose';
import { ChangeRequestDocument } from '../schemas/change-request.schema';

export async function changeRequestPreSave(
  this: ChangeRequestDocument,
  next: (err?: Error) => void,
) {
  try {
    if (!this.ChangeRequestId) {
      const model =
        this.constructor as Model<ChangeRequestDocument>;

      const latestRequest = await model
        .findOne(
          { ChangeRequestId: { $ne: null } },
          { ChangeRequestId: 1 },
        )
        .sort({ created_at: -1 })
        .lean();

      let nextNumericPart = 1;

      if (latestRequest?.ChangeRequestId) {
        const numericPart = parseInt(
          latestRequest.ChangeRequestId.slice(2),
          10,
        );

        if (!isNaN(numericPart)) {
          nextNumericPart = numericPart + 1;
        }
      }

      this.ChangeRequestId = `CR${nextNumericPart
        .toString()
        .padStart(3, '0')}`;
    }

    next();
  } catch (error) {
    next(error as Error);
  }
}
