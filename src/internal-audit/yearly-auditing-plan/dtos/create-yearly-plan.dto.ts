import { IsNumber, IsArray, IsString, IsMongoId, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class SelectedDto {
  @IsMongoId()
  Process: string;

  @IsString()
  Risk: string;

  @IsArray()
  monthNames: string[];
}

export class CreateYearlyPlanDto {
  @IsMongoId()
  departmentId: string;

  @IsNumber()
  Year: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SelectedDto)
  Selected: SelectedDto[];

  @IsString()
  createdBy: string;
}
