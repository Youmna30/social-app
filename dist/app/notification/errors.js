"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationAlreadyRead = exports.noNotificationFound = void 0;
const error_1 = require("../../pkg/error/error");
exports.noNotificationFound = new error_1.AppError("No notification found", 404);
exports.notificationAlreadyRead = new error_1.AppError("Notification is already marked as read", 400);
