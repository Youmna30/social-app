import { Model } from "mongoose";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { INotification } from "../interface/notification.interface";
import { Notification } from "../model/notification.model";

export class NotificationRepository extends AbstractRepository<INotification> {
  constructor() {
    super(Notification as unknown as Model<INotification>);
  }
  async countUnreadNotifications(userId: string): Promise<number> {
    return Notification.countDocuments({ recipientId: userId, isRead: false });
  }
}
