import { Participants } from '../schemas/participants.schema';
import { Document, Model } from 'mongoose';

export class ParticipantsHooks {
  static async generateParticipantId(this: Participants & Document, next: (err?: any) => void) {
    try {
      if (!this.isNew || this.ParticipantId) return next();

      // Type the constructor as a Mongoose Model
      const ParticipantsModel = this.constructor as Model<Participants & Document>;

      const latestParticipant = await ParticipantsModel.findOne({}, { ParticipantId: 1 })
        .sort({ ParticipantId: -1 })
        .exec();

      let nextNumericPart = 1;
      if (latestParticipant?.ParticipantId) {
        const numericPart = parseInt(latestParticipant.ParticipantId.slice(1), 10);
        nextNumericPart = numericPart + 1;
      }

      this.ParticipantId = 'P' + nextNumericPart.toString().padStart(3, '0');
      next();
    } catch (error) {
      next(error);
    }
  }
}
