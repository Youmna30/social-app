import { Router } from "express";
import { NotificationController } from "./controller/notification.controller";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/tokens";
import { authGuard } from "../../lib/auth/guard";

const notificationController = container.resolve<NotificationController>(
  TOKENS.NotificationController,
);

export const notificationRouter = Router();
notificationRouter.get(
  "/get-notifications",
  authGuard,
  notificationController.getUserNotifications,
);
notificationRouter.put(
  "/mark-as-read/:notificationId",
  authGuard,
  notificationController.markNotificationAsRead,
);
notificationRouter.get(
  "/get-notification/:notificationId",
  authGuard,
  notificationController.getOneNotification,
);

export default notificationRouter;
