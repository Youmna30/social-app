import { AppError } from "../../pkg/error/error";

export const noNotificationFound = new AppError("No notification found", 404);
export const notificationAlreadyRead = new AppError(
  "Notification is already marked as read",
  400,
);
