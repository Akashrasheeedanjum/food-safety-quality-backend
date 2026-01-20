import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CalibrationRecordModule} from './tech/calibration-record/calibration-record.module';
import { CompanyModule} from './account-creation/company/company.module';
import { DepartmentModule} from './account-creation/department/department.module';
import { UserModule} from './account-creation/users/user.module';
import { ModuleModule} from './account-creation/modules/modules.module';
import { EquipmentModule} from './tech/equipment/equipment.module';
import { UploadDocumentsModule} from './admin/upload-documents/upload-documents.module';
import { MachineryModule} from './tech/machinery/machinery.module';
import { WorkRequestModule} from './tech/work-request/work-request.module';
import { PreventiveMaintenanceModule} from './tech/preventive-maintenance/preventive-maintenance.module';
import { EmployeeModule} from './hr/employee/employee.module';
import { SupplierModule} from './hr/supplier/supplier.module';
import { TrainingModule} from './hr/training/training.module';
import { PersonalRequisitionModule} from './hr/personal-requisition/personal-requisition.module';
import { YearlyTrainingPlanModule} from './hr/yearly-training-plan/yearly-training-plan.module';
import { MonthlyTrainingPlanModule} from './hr/monthly-training-plan/monthly-training-plan.module';
import { TrainerModule} from './hr/trainer/trainer.module';
// admin
import { ChangeRequestModule} from './admin/change-request/change-request.module';
import { DocumentModule} from './admin/document/document.module';
import { FormRecordsModule} from './admin/form-records/form-records.module';
import { ListOfFormsModule} from './admin/list-of-forms/list-of-forms.module';
// Auditor
import { ConductAuditsModule} from './auditor/conduct-audits/conduct-audits.module';
import { CorrectiveActionModule } from './auditor/corrective-action/corrective-action.module';
import { CreateChecklistModule} from './auditor/create-checklist/create-checklist.module';
import { ReportsModule} from './auditor/reports/reports.module';
// cloudinary
import { CloudinaryModule } from './cloudinary/cloudinary.module';
// email
import { EmailModule } from './email/email.module';
// management-rev
import { MRMModule } from './management-rev/mrm/mrm.module';
import { NotificationModule } from './management-rev/notification/notification.module';
import { ParticipantsModule} from './management-rev/participants/participants.module';
// internal-audit
import { InternalAuditorModule} from './internal-audit/internal-auditor/internal-auditor.module';
import { MonthlyAuditingPlanModule} from './internal-audit/monthly-auditing-plan/monthly-auditing-plan.module';
import { ProcessOwnerModule} from './internal-audit/process-owner/process-owner.module';
import { YearlyAuditingPlanModule} from './internal-audit/yearly-auditing-plan/yearly-auditing-plan.module';
//haccp
import { ConductHaccpModule} from './haccp/conduct-haccp/conduct-haccp.module';
import { DecisionTreeModule} from './haccp/decision-tree/decision-tree.module';
import { FoodSafetyPlanModule} from './haccp/food-safety-plan/food-safety-plan.module';
import { HaccpTeamModule} from './haccp/haccp-team/haccp-team.module';
import { ProcessesModule} from './haccp/processes/processes.module';
import { ProductModule} from './haccp/product/product.module';
// authmodule
import { AuthModule } from './auth/auth.module';






@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      useFactory: async () => ({
        uri: process.env.MONGODB_URI,
        connectionFactory: (connection) => {
          console.log('✅ MongoDB connected successfully');
          return connection;
        },
      }),
    }),
    // Account-Creation
    CompanyModule,
    DepartmentModule,
    UserModule,
    ModuleModule,
    // Tech
    EquipmentModule,
    CalibrationRecordModule,
    MachineryModule,
    PreventiveMaintenanceModule,
    WorkRequestModule,
    // admin
    UploadDocumentsModule,
    ChangeRequestModule,
    DocumentModule,
    FormRecordsModule,
    ListOfFormsModule,
    // HR
    EmployeeModule,
    TrainingModule,
    SupplierModule,
    PersonalRequisitionModule,
    YearlyTrainingPlanModule,
    MonthlyTrainingPlanModule,
    TrainerModule,
    // Auditor
    ConductAuditsModule,
    CorrectiveActionModule,
    CreateChecklistModule,
    ReportsModule,
    //cloudinary
    CloudinaryModule,
    // email
    EmailModule,
    // management-rev
    MRMModule,
    NotificationModule,
    ParticipantsModule,
    // internal-audit
    InternalAuditorModule,
    MonthlyAuditingPlanModule,
    ProcessOwnerModule,
    YearlyAuditingPlanModule,
    //haccp
    ConductHaccpModule,
    DecisionTreeModule,
    FoodSafetyPlanModule,
    HaccpTeamModule,
    ProcessesModule,
    ProductModule,
    // auth
    AuthModule,

    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
