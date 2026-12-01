import { model, Schema } from "mongoose";
import {
  INotification,
  INotificationType,
} from "../interface/notification.interface";

const notificationSchema = new Schema<INotification>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    targetUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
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
