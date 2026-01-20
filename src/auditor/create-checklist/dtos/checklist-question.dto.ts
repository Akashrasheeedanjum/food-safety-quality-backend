import { IsString, IsBoolean, IsOptional, IsEnum } from 'class-validator';

export class ChecklistQuestionDto {
  @IsOptional()
  @IsString()
  _id?: string;

  @IsString()
  questionText: string;

  @IsEnum(['Yes/No', 'GradingSystem', 'Good/Fair/Poor', 'Safe/AtRisk', 'Pass/Fail', 'Compliant/NonCompliant', 'Conform/MinorNonComform/MajorNonConform/CriticalNonConform/Observation'])
  ComplianceType: string;

  @IsOptional()
  @IsBoolean()
  Required?: boolean;
}
