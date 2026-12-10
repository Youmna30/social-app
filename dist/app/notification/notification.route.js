"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationRouter = void 0;
const express_1 = require("express");
const container_1 = __importDefault(require("../../lib/di/container"));
const tokens_1 = require("../../lib/di/tokens");
const guard_1 = require("../../lib/auth/guard");
const notificationController = container_1.default.resolve(tokens_1.TOKENS.NotificationController);
exports.notificationRouter = (0, express_1.Router)();
exports.notificationRouter.get("/get-notifications-with-count", guard_1.authGuard, notificationController.getUserNotificationswithCount);
exports.notificationRouter.get("/get-notification/:notificationId", guard_1.authGuard, notificationController.getOneNotification);
exports.notificationRouter.put("/mark-as-read/:notificationId", guard_1.authGuard, notificationController.markNotificationAsRead);
exports.notificationRouter.put("/mark-all-as-read", guard_1.authGuard, notificationController.markAllNotificationsAsRead);
exports.notificationRouter.delete("/delete-notification/:notificationId", guard_1.authGuard, notificationController.deleteNotification);
exports.default = exports.notificationRouter;
