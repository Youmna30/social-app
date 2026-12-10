"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRepository = void 0;
const abstract_repository_1 = require("../../../lib/db/abstract.repository");
const notification_model_1 = require("../model/notification.model");
class NotificationRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(notification_model_1.Notification);
    }
    async countUnreadNotifications(userId) {
        return notification_model_1.Notification.countDocuments({ recipientId: userId, isRead: false });
    }
}
exports.NotificationRepository = NotificationRepository;
