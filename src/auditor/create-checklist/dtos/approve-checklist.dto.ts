import { IsMongoId, IsString } from 'class-validator';

export class ApproveChecklistDto {
  @IsMongoId()
  id: string;

  @IsString()
  approvedBy: string;
}
