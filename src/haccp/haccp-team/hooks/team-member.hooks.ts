import { Model } from 'mongoose';
import { TeamMemberDocument } from '../schemas/team-member.schema';

export class TeamMemberHooks {
  static async generateUserId(
    this: TeamMemberDocument,
    next: (err?: Error) => void,
  ) {
    try {
      if (!this.isNew || this.UserId) {
        return next();
      }

      // ✅ Properly typed model
      const TeamMemberModel =
        this.constructor as Model<TeamMemberDocument>;

      const latestUser = await TeamMemberModel
        .findOne({}, { UserId: 1 })
        .sort({ UserId: -1 })
        .exec();

      let nextNumericPart = 1;

      if (latestUser?.UserId) {
        const numericPart = parseInt(
          latestUser.UserId.slice(1),
          10,
        );

        if (!isNaN(numericPart)) {
          nextNumericPart = numericPart + 1;
        }
      }

      this.UserId =
        'U' + nextNumericPart.toString().padStart(3, '0');

      next();
    } catch (error) {
      next(error as Error);
    }
  }
}
