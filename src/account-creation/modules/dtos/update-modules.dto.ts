import { PartialType } from '@nestjs/swagger';
import { CreateModuleDto } from './create-modules.dto';

export class UpdateModuleDto extends PartialType(CreateModuleDto) {}
