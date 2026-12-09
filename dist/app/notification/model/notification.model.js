"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = void 0;
const mongoose_1 = require("mongoose");
const notification_interface_1 = require("../interface/notification.interface");
const notificationSchema = new mongoose_1.Schema({
    senderId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    recipientId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
    },
    targetId: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    message: {
        type: String,
        required: true,
    },
    isRead: {
        type: Boolean,
        default: false,
    },
    type: {
        type: String,
        enum: [...Object.values(notification_interface_1.INotificationType)],
    },
}, {
    timestamps: true,
});
exports.Notification = (0, mongoose_1.model)("Notification", notificationSchema);
