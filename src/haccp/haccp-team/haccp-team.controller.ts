import { Controller, Post, Get, Delete, Patch, Body, Param, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { HaccpTeamService } from './haccp-team.service';
import { CreateHaccpTeamDto } from './dtos/create-haccp-team.dto';

@Controller('haccp-team')
export class HaccpTeamController {
  constructor(private readonly haccpTeamService: HaccpTeamService) {}

  @Post('create-haccp-team')
  @UseInterceptors(FilesInterceptor('files', 100))
  async createHaccpTeam(@Body() body: any, @UploadedFiles() files: Express.Multer.File[]) {
    const createDto: CreateHaccpTeamDto = {
      userId: body.userId,
      teamName: JSON.parse(body.Data).teamName,
      Department: JSON.parse(body.Data).Department,
      DocumentType: JSON.parse(body.Data).DocumentType,
      TeamMembers: JSON.parse(body.Data).TeamMembers,
      files: files || [],
    };
    return this.haccpTeamService.createHaccpTeam(createDto);
  }

  @Get('get-all-haccp-teams/:departmentId')
  async getAllHaccpTeams(@Param('departmentId') departmentId: string) {
    return this.haccpTeamService.getAllHaccpTeams(departmentId);
  }

  @Get('get-approved-haccp-teams/:departmentId')
  async getApprovedHaccpTeams(@Param('departmentId') departmentId: string) {
    return this.haccpTeamService.getApprovedHaccpTeams(departmentId);
  }

  @Get('get-haccp-team/:teamId')
  async getHaccpTeam(@Param('teamId') teamId: string) {
    return this.haccpTeamService.getHaccpTeam(teamId);
  }

  @Delete('delete-haccp-team/:teamId')
  async deleteHaccpTeam(@Param('teamId') teamId: string) {
    return this.haccpTeamService.deleteHaccpTeam(teamId);
  }

  @Delete('delete-all-haccp-teams')
  async deleteAllHaccpTeams(): Promise<{ status: boolean; message: string; data: any }> {
    return this.haccpTeamService.deleteAllHaccpTeams();
  }

  @Patch('approveHaccpTeam')
  async approveHaccpTeam(@Body() body: { id: string; approvedBy: string }) {
    return this.haccpTeamService.approveHaccpTeam(body.id, body.approvedBy);
  }

  @Patch('disapproveHaccpTeam')
  async disapproveHaccpTeam(@Body() body: { id: string; disapprovedBy: string; Reason: string }) {
    return this.haccpTeamService.disapproveHaccpTeam(body.id, body.disapprovedBy, body.Reason);
  }
}
