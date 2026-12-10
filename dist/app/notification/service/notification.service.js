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
exports.NotificationService = void 0;
const tsyringe_1 = require("tsyringe");
const notification_repository_1 = require("../repository/notification.repository");
const errors_1 = require("../errors");
const tokens_1 = require("../../../lib/di/tokens");
let NotificationService = class NotificationService {
    notificationRepository;
    constructor(notificationRepository) {
        this.notificationRepository = notificationRepository;
    }
    async getUserNotificationsWithCount(userId) {
        const notifications = await this.notificationRepository.getAll({
            recipientId: userId,
        });
        const unreadCount = await this.notificationRepository.countUnreadNotifications(userId);
        return { notifications, unreadCount };
    }
    async getOneNotification(notificationId, userId) {
        const notification = await this.notificationRepository.getOne({
            _id: notificationId,
            recipientId: userId,
        });
        if (!notification) {
            throw errors_1.noNotificationFound;
        }
        return notification;
    }
    async markOneNotificationAsRead(notificationId, userId) {
        const notification = await this.notificationRepository.getOne({
            _id: notificationId,
            recipientId: userId,
        });
        if (!notification) {
            throw errors_1.noNotificationFound;
        }
        if (notification.isRead)
            throw errors_1.notificationAlreadyRead;
        return this.notificationRepository.update({ _id: notificationId, recipientId: userId }, { isRead: true }, { returnDocument: "after" });
    }
    async markAllNotificationsAsRead(userId) {
        const result = await this.notificationRepository.update({ recipientId: userId, isRead: false }, { isRead: true }, { returnDocument: "after" });
        if (!result)
            throw errors_1.noNotificationFound;
        return result;
    }
    async deleteNotification(notificationId, userId) {
        const notification = await this.notificationRepository.getOne({
            _id: notificationId,
            recipientId: userId,
        });
        if (!notification) {
            throw errors_1.noNotificationFound;
        }
        return this.notificationRepository.delete(notificationId);
    }
    async deleteAllNotificationsOfTarget(targetId) {
        return this.notificationRepository.deleteMany({
            targetId: targetId,
        });
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.NotificationRepository)),
    __metadata("design:paramtypes", [notification_repository_1.NotificationRepository])
], NotificationService);
