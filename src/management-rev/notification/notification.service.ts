import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification } from './schemas/notification.schema';
import { Agenda } from './schemas/agenda.schema';
import { Participants } from '../participants/schemas/participants.schema';
import { CreateNotificationDto } from './dtos/create-notification.dto';
import { EmailService } from '../../email/email.service';

@Injectable()
export class NotificationService {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<Notification>,
    @InjectModel(Agenda.name) private agendaModel: Model<Agenda>,
    @InjectModel(Participants.name) private participantsModel: Model<Participants>,
    private emailService: EmailService,
  ) {}

  async createNotification(createDto: CreateNotificationDto) {
    const participants = await this.participantsModel.find({ _id: { $in: createDto.Participants } });
    const participantEmails = participants.map(p => p.Email);

    const createdAgendas = await this.agendaModel.create(createDto.Agendas);
    const agendaIds = createdAgendas.map(a => a._id);

    const notification = new this.notificationModel({
      ...createDto,
      Agendas: agendaIds,
      UserDepartment: createDto.departmentId,
      CreationDate: new Date(),
    });

    await notification.save();

    // Send email notification
    const emailBody = `Meeting Notification

Venue: ${createDto.Venue}
MRM No: ${createDto.MRMNo}
Date: ${createDto.Date}
Time: ${createDto.Time}

Agendas:
${createDto.Agendas.map(agenda => `- ${agenda.Name}: ${agenda.Description || ''}`).join('\n')}`;

    for (const email of participantEmails) {
      try {
        await this.emailService.sendEmail(email, 'New Meeting Notification', emailBody);
      } catch (error) {
        console.error(`Failed to send email to ${email}:`, error);
      }
    }

    return { status: true, message: 'Notification created and emails sent successfully', data: notification };
  }

  async getAllNotifications(departmentId: string) {
    const notifications = await this.notificationModel
      .find({ UserDepartment: departmentId as any })
      .populate('Agendas')
      .populate('Participants')
      .populate('UserDepartment')
      .sort({ createdAt: -1 });
    return { status: true, data: notifications };
  }

  async getNotification(id: string) {
    const notification = await this.notificationModel.findById(id);
    if (!notification) throw new NotFoundException(`Notification document with ID: ${id} not found`);
    return { status: true, data: notification };
  }

  async deleteNotification(id: string) {
    const deleted = await this.notificationModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException(`Notification document with ID: ${id} not found`);
    return { status: true, message: 'Notification document deleted successfully', data: deleted };
  }

  async deleteAllNotifications(): Promise<{ status: boolean; message: string; data: any }> {
    const result = await this.notificationModel.deleteMany({});
    if (result.deletedCount === 0) throw new NotFoundException('No Notification documents found to delete!');
    return { status: true, message: 'All Notification documents have been deleted!', data: result };
  }
}
