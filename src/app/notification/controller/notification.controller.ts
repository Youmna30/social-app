import { Request, Response, NextFunction } from "express";
import { NotificationService } from "../service/notification.service";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { Types } from "mongoose";

@injectable()
export class NotificationController {
  constructor(
    @inject(TOKENS.NotificationService)
    private readonly notificationService: NotificationService,
  ) {}

  getUserNotificationswithCount = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const { notifications, unreadCount } =
        await this.notificationService.getUserNotificationsWithCount(userId);
      return res.status(200).send({
        message: "Notifications retrieved successfully",
        success: true,
        notifications,
        unreadCount,
      });
    } catch (error) {
      next(error);
    }
  };
  getOneNotification = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const notificationId = req.params.notificationId as string;
      const notification = await this.notificationService.getOneNotification(
        notificationId,
        userId,
      );
      return res.status(200).send({
        message: "Notification retrieved successfully",
        success: true,
        notification,
      });
    } catch (error) {
      next(error);
    }
  };
  markNotificationAsRead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const notificationId = req.params.notificationId as string;
      const updatedNotification =
        await this.notificationService.markOneNotificationAsRead(
          notificationId,
          userId,
        );
      return res.status(200).send({
        message: "Notification marked as read successfully",
        success: true,
        notification: updatedNotification,
      });
    } catch (error) {
      next(error);
    }
  };
  markAllNotificationsAsRead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const updatedNotifications =
        await this.notificationService.markAllNotificationsAsRead(userId);
      return res.status(200).send({
        message: "All notifications marked as read successfully",
        success: true,
        notifications: updatedNotifications,
      });
    } catch (error) {
      next(error);
    }
  };
  deleteNotification = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const notificationId = req.params
        .notificationId as unknown as Types.ObjectId;
      await this.notificationService.deleteNotification(notificationId, userId);
      return res.status(200).send({
        message: "Notification deleted successfully",
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
  deleteAllNotificationsOfTarget = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const targetId = req.params.targetId as unknown as Types.ObjectId;
      await this.notificationService.deleteAllNotificationsOfTarget(targetId);
      return res.status(200).send({
        message: "All notifications of the target deleted successfully",
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
}
