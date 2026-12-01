import { Types } from "mongoose";

export enum INotificationType {
  LIKE = "like",
  COMMENT = "comment",
  FOLLOW_REQUEST = "followRequest",
  MESSAGE = "message",
  FOLLOW_ACCEPTED = "followAccepted",
  LOGIN = "login",
  OTHER = "other",
}
export interface INotification {
  userId: Types.ObjectId;
  targetUserId?: Types.ObjectId;
  message: string;
  isRead: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  type?: INotificationType;
}
