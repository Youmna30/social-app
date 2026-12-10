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
  async getUserNotificationsWithCount(userId: string) {
    const notifications = await this.notificationRepository.getAll({
      recipientId: userId,
    });
    const unreadCount =
      await this.notificationRepository.countUnreadNotifications(userId);
    return { notifications, unreadCount };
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
  async markOneNotificationAsRead(notificationId: string, userId: string) {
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
  async markAllNotificationsAsRead(userId: string) {
    const result = await this.notificationRepository.update(
      { recipientId: userId, isRead: false },
      { isRead: true },
      { returnDocument: "after" },
    );
    if (!result) throw noNotificationFound;
    return result;
  }
  async deleteNotification(notificationId: Types.ObjectId, userId: string) {
    const notification = await this.notificationRepository.getOne({
      _id: notificationId,
      recipientId: userId,
    });
    if (!notification) {
      throw noNotificationFound;
    }
    return this.notificationRepository.delete(notificationId);
  }
  async deleteAllNotificationsOfTarget(targetId: Types.ObjectId) {
    return this.notificationRepository.deleteMany({
      targetId: targetId,
    });
  }
}
