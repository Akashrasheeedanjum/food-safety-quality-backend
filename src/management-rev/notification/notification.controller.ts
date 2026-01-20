import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dtos/create-notification.dto';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('create-notification')
  async createNotification(@Body() createDto: CreateNotificationDto) {
    return this.notificationService.createNotification(createDto);
  }

  @Get('get-all-notifications/:departmentId')
  async getAllNotifications(@Param('departmentId') departmentId: string) {
    return this.notificationService.getAllNotifications(departmentId);
  }

  @Get('get-notification')
  async getNotification(@Body('id') id: string) {
    return this.notificationService.getNotification(id);
  }

  @Delete('delete-notification')
  async deleteNotification(@Body('id') id: string) {
    return this.notificationService.deleteNotification(id);
  }

  @Delete('delete-all-notifications')
  async deleteAllNotifications(): Promise<{ status: boolean; message: string; data: any }> {
    return this.notificationService.deleteAllNotifications();
  }
}
