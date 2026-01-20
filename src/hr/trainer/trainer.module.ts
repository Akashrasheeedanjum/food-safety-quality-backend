// TEST/hr/trainer/trainer.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TrainerController } from './trainer.controller';
import { TrainerService } from './trainer.service';
import { User, UserSchema } from '../../account-creation/users/schemas/user.schema';
import { Company, CompanySchema } from '../../account-creation/company/schemas/company.schema';
import { Department, DepartmentSchema } from '../../account-creation/department/schemas/department.schema';
import { CloudinaryModule } from '../../cloudinary/cloudinary.module';
import { EmailModule } from '../../email/email.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Company.name, schema: CompanySchema },
      { name: Department.name, schema: DepartmentSchema },
    ]),
    CloudinaryModule,
    EmailModule,
  ],
  controllers: [TrainerController],
  providers: [TrainerService],
  exports: [TrainerService],
})
export class TrainerModule {}
