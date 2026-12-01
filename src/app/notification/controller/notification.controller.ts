import { Request, Response, NextFunction } from "express";
import { NotificationService } from "../service/notification.service";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class NotificationController {
  constructor(
    @inject(TOKENS.NotificationService)
    private readonly notificationService: NotificationService,
  ) {}

  getUserNotifications = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const notifications =
        await this.notificationService.getUserNotifications(userId);
      return res.status(200).send({
        message: "Notifications retrieved successfully",
        success: true,
        notifications,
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
        await this.notificationService.markNotificationAsRead(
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
}
