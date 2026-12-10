import { Types } from "mongoose";

export enum INotificationType {
  LIKE = "like",
  COMMENT = "comment",
  REPLY = "reply",
  FOLLOW_REQUEST = "followRequest",
  MESSAGE = "message",
  FOLLOW_ACCEPTED = "followAccepted",
  LOGIN = "login",
  OTHER = "other",
}
export interface INotification {
  senderId: Types.ObjectId;
  recipientId?: Types.ObjectId;
  targetId?: Types.ObjectId;
  message: string;
  isRead: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  type?: INotificationType;
}
