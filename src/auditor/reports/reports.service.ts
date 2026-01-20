import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reports } from './schemas/reports.schema';
import { CreateReportDto } from './dtos/create-report.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Reports.name) private reportsModel: Model<Reports>,
  ) {}

  async addReport(createDto: CreateReportDto) {
    const report = new this.reportsModel({
      ConductAudit: createDto.ConductAudit,
      ReportBy: createDto.reportBy,
      ReportDate: new Date(),
      UserDepartment: createDto.departmentId,
      SelectedAnswers: createDto.SelectedAnswers || [],
    });

    await report.save();
    return { status: true, message: 'The Report is added!', data: report };
  }

  async readReports(departmentId: string) {
    const reports = await this.reportsModel
      .find({ UserDepartment: departmentId as any })
      .populate('UserDepartment')
      .populate({
        path: 'ConductAudit',
        populate: [
          { path: 'Checklist', populate: { path: 'Department' } },
          { path: 'Answers', populate: { path: 'question' } },
        ],
      })
      .populate({
        path: 'SelectedAnswers.Answer',
        populate: { path: 'question' },
      });
    return { status: true, message: 'The following are Reports!', data: reports };
  }

  async readReportByAuditId(auditId: string, departmentId: string) {
    const reports = await this.reportsModel
      .find({ ConductAudit: auditId as any, UserDepartment: departmentId as any })
      .populate('UserDepartment')
      .populate({
        path: 'ConductAudit',
        populate: [
          { path: 'Checklist', populate: { path: 'Department' } },
          { path: 'Answers', populate: { path: 'question' } },
        ],
      })
      .populate({
        path: 'SelectedAnswers.Answer',
        populate: { path: 'question' },
      });
    return { status: true, message: 'The following are Reports!', data: reports };
  }

  async readReportById(reportId: string) {
    const report = await this.reportsModel
      .findById(reportId)
      .populate('UserDepartment')
      .populate({
        path: 'ConductAudit',
        populate: [
          { path: 'Checklist', populate: { path: 'Department' } },
          { path: 'Answers', populate: { path: 'question' } },
        ],
      })
      .populate({
        path: 'SelectedAnswers.Answer',
        populate: { path: 'question' },
      });
    if (!report) throw new NotFoundException('Report not found!');

    const totalCollections = await this.reportsModel.countDocuments();
    return { status: true, message: 'The following are Reports!', totaldocuments: totalCollections, data: report };
  }

  async deleteReport(id: string) {
    const deleted = await this.reportsModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Report not found!');
    return { status: true, message: 'Report has been deleted!', data: deleted };
  }

  async deleteAllReports(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.reportsModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No Reports Found to Delete!');
    return { status: true, message: 'All Reports have been deleted!', data: result };
  }
}
