import { IsMongoId, IsString } from 'class-validator';

export class DisapproveChecklistDto {
  @IsMongoId()
  id: string;

  @IsString()
  disapprovedBy: string;

  @IsString()
  Reason: string;
}
