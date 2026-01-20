import { Controller, Post, Get, Delete, Body, Param, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CorrectiveActionService } from './corrective-action.service';
import { CreateCorrectiveActionDto } from './dtos/create-corrective-action.dto';

@Controller('corrective-action')
export class CorrectiveActionController {
  constructor(private readonly correctiveActionService: CorrectiveActionService) {}

  @Post('addCorrectiveAction')
  @UseInterceptors(FilesInterceptor('files', 100))
  async addCorrectiveAction(@Body() body: any, @UploadedFiles() files: Express.Multer.File[]) {
    const createDto: CreateCorrectiveActionDto = {
      userId: body.userId,
      Report: body.Report,
      Answers: JSON.parse(body.Answers),
      files: files || [],
    };
    return this.correctiveActionService.addCorrectiveAction(createDto);
  }

  @Get('readCorrectiveActionByReportId/:reportId/:departmentId')
  async readCorrectiveActionByReportId(@Param('reportId') reportId: string, @Param('departmentId') departmentId: string) {
    return this.correctiveActionService.readCorrectiveActionByReportId(reportId, departmentId);
  }

  @Get('readCorrectiveActionById/:actionId')
  async readCorrectiveActionById(@Param('actionId') actionId: string) {
    return this.correctiveActionService.readCorrectiveActionById(actionId);
  }

  @Delete('deleteCorrectiveAction')
  async deleteCorrectiveAction(@Body('id') id: string) {
    return this.correctiveActionService.deleteCorrectiveAction(id);
  }

  @Delete('deleteAllCorrectiveActions')
  async deleteAllCorrectiveActions(): Promise<{ status: boolean; message: string; data: any }> {
    return this.correctiveActionService.deleteAllCorrectiveActions();
  }
}
