import { Types } from "mongoose";
import { IUser } from "../../user/interface/user.interface";
export enum OnModel {
  User = "User",
  Group = "Group",
}
export interface IMessage {
  text: string;
  from: string | Types.ObjectId | IUser;
  to: string | Types.ObjectId;
  onModel: OnModel;
  createdAt?: Date;
  updatedAt?: Date;
}
