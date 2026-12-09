import { model, Schema } from "mongoose";
import {
  INotification,
  INotificationType,
} from "../interface/notification.interface";

const notificationSchema = new Schema<INotification>(
  {
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipientId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    targetId: {
      type: Schema.Types.ObjectId,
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
      enum: [...Object.values(INotificationType)],
    },
  },
  {
    timestamps: true,
  },
);

export const Notification = model("Notification", notificationSchema);
