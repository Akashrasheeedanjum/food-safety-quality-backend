import { Model } from 'mongoose';
import { UserDocument } from '../schemas/user.schema';

export class UserHooks {
  static async generateUserId(this: UserDocument) {
    if (!this.UserId) {
      const userModel = this.model('User') as Model<UserDocument>;

      const latestUser = await userModel
        .findOne({}, { UserId: 1 })
        .sort({ created_at: -1 })
        .exec();

      let nextNumber = 1;
      if (latestUser?.UserId) {
        const numericPart = parseInt(latestUser.UserId.replace('U', ''), 10);
        if (!isNaN(numericPart)) nextNumber = numericPart + 1;
      }

      this.UserId = `U${nextNumber.toString().padStart(3, '0')}`;
    }
  }
}
