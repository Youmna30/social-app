import { inject, injectable } from "tsyringe";
import { NotificationRepository } from "../repository/notification.repository";
import { noNotificationFound, notificationAlreadyRead } from "../errors";
import { TOKENS } from "../../../lib/di/tokens";
import { Types } from "mongoose";

@injectable()
export class NotificationService {
  constructor(
    @inject(TOKENS.NotificationRepository)
    private readonly notificationRepository: NotificationRepository,
  ) {}
  async getUserNotifications(userId: string) {
    const notifications = await this.notificationRepository.getAll({
      recipientId: userId,
    });
    await this.markAllNotificationsAsRead(userId);
    return notifications;
  }
  async markNotificationAsRead(notificationId: string, userId: string) {
    const notification = await this.notificationRepository.getOne({
      _id: notificationId,
      recipientId: userId,
    });
    if (!notification) {
      throw noNotificationFound;
    }
    if (notification.isRead) throw notificationAlreadyRead;
    return this.notificationRepository.update(
      { _id: notificationId, recipientId: userId },
      { isRead: true },
      { returnDocument: "after" },
    );
  }
  async getOneNotification(notificationId: string, userId: string) {
    const notification = await this.notificationRepository.getOne({
      _id: notificationId,
      recipientId: userId,
    });
    if (!notification) {
      throw noNotificationFound;
    }
    return notification;
  }
  async markAllNotificationsAsRead(userId: string) {
    return this.notificationRepository.update(
      { recipientId: userId, isRead: false },
      { isRead: true },
      {},
    );
  }
}
