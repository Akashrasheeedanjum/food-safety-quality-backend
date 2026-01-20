import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { DecisionTreeService } from './decision-tree.service';
import { CreateDecisionTreeDto } from './dtos/create-decision-tree.dto';
import { UpdateDecisionTreeDto } from './dtos/update-decision-tree.dto';
import { ApproveDecisionTreeDto } from './dtos/approve-decision-tree.dto';
import { DisapproveDecisionTreeDto } from './dtos/disapprove-decision-tree.dto';

@Controller('decision-tree')
export class DecisionTreeController {
  constructor(private readonly decisionTreeService: DecisionTreeService) {}

  @Post('create-decision-tree')
  async createDecisionTree(@Body() createDecisionTreeDto: CreateDecisionTreeDto) {
    return this.decisionTreeService.createDecisionTree(createDecisionTreeDto);
  }

  @Get('get-all-decision-trees/:departmentId')
  async getAllDecisionTrees(@Param('departmentId') departmentId: string) {
    return this.decisionTreeService.getAllDecisionTrees(departmentId);
  }

  @Get('get-approved-decision-trees/:departmentId')
  async getApprovedDecisionTrees(@Param('departmentId') departmentId: string) {
    return this.decisionTreeService.getApprovedDecisionTrees(departmentId);
  }

  @Get('get-decision-tree/:treeId')
  async getDecisionTree(@Param('treeId') treeId: string) {
    return this.decisionTreeService.getDecisionTree(treeId);
  }

  @Delete('delete-decision-tree')
  async deleteDecisionTree(@Body('id') id: string) {
    return this.decisionTreeService.deleteDecisionTree(id);
  }

  @Delete('delete-all-decision-trees')
  async deleteAllDecisionTrees(): Promise<{ status: boolean; message: string; data: any }> {
    return this.decisionTreeService.deleteAllDecisionTrees();
  }

  @Patch('update-decision-tree/:treeId')
  async updateDecisionTree(
    @Param('treeId') treeId: string,
    @Body() updateDecisionTreeDto: UpdateDecisionTreeDto,
  ) {
    return this.decisionTreeService.updateDecisionTree(treeId, updateDecisionTreeDto);
  }

  @Patch('approve-decision-tree')
  async approveDecisionTree(@Body() approveDecisionTreeDto: ApproveDecisionTreeDto) {
    return this.decisionTreeService.approveDecisionTree(approveDecisionTreeDto);
  }

  @Patch('disapprove-decision-tree')
  async disapproveDecisionTree(@Body() disapproveDecisionTreeDto: DisapproveDecisionTreeDto) {
    return this.decisionTreeService.disapproveDecisionTree(disapproveDecisionTreeDto);
  }
}
