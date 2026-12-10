"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationController = void 0;
const notification_service_1 = require("../service/notification.service");
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
let NotificationController = class NotificationController {
    notificationService;
    constructor(notificationService) {
        this.notificationService = notificationService;
    }
    getUserNotificationswithCount = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const { notifications, unreadCount } = await this.notificationService.getUserNotificationsWithCount(userId);
            return res.status(200).send({
                message: "Notifications retrieved successfully",
                success: true,
                notifications,
                unreadCount,
            });
        }
        catch (error) {
            next(error);
        }
    };
    getOneNotification = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const notificationId = req.params.notificationId;
            const notification = await this.notificationService.getOneNotification(notificationId, userId);
            return res.status(200).send({
                message: "Notification retrieved successfully",
                success: true,
                notification,
            });
        }
        catch (error) {
            next(error);
        }
    };
    markNotificationAsRead = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const notificationId = req.params.notificationId;
            const updatedNotification = await this.notificationService.markOneNotificationAsRead(notificationId, userId);
            return res.status(200).send({
                message: "Notification marked as read successfully",
                success: true,
                notification: updatedNotification,
            });
        }
        catch (error) {
            next(error);
        }
    };
    markAllNotificationsAsRead = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const updatedNotifications = await this.notificationService.markAllNotificationsAsRead(userId);
            return res.status(200).send({
                message: "All notifications marked as read successfully",
                success: true,
                notifications: updatedNotifications,
            });
        }
        catch (error) {
            next(error);
        }
    };
    deleteNotification = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const notificationId = req.params
                .notificationId;
            await this.notificationService.deleteNotification(notificationId, userId);
            return res.status(200).send({
                message: "Notification deleted successfully",
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    };
    deleteAllNotificationsOfTarget = async (req, res, next) => {
        try {
            const targetId = req.params.targetId;
            await this.notificationService.deleteAllNotificationsOfTarget(targetId);
            return res.status(200).send({
                message: "All notifications of the target deleted successfully",
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    };
};
exports.NotificationController = NotificationController;
exports.NotificationController = NotificationController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.NotificationService)),
    __metadata("design:paramtypes", [notification_service_1.NotificationService])
], NotificationController);
