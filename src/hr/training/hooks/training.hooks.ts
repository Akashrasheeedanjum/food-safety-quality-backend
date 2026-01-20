import { Model } from 'mongoose';
import { TrainingDocument } from '../schemas/training.schema';

export class TrainingHooks {
  static async generateTrainingCode(this: TrainingDocument) {
    // Generate TrainingCode
    if (!this.TrainingCode) {
      const trainingModel =
        this.model('Training') as Model<TrainingDocument>;

      const latestTraining = await trainingModel
        .findOne({}, { TrainingCode: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;

      if (latestTraining?.TrainingCode) {
        const numericPart = Number(
          latestTraining.TrainingCode.replace('TR', ''),
        );

        if (!isNaN(numericPart)) {
          nextNumber = numericPart + 1;
        }
      }

      this.TrainingCode = `TR${nextNumber
        .toString()
        .padStart(3, '0')}`;
    }

    // Set CreationDate
    if (!this.CreationDate) {
      this.CreationDate = new Date();
    }
  }
}
