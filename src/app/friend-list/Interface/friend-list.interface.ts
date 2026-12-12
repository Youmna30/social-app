import { Types } from "mongoose";
import { IUser } from "../../user/interface/user.interface";

export interface IFriendList {
  userId: string | Types.ObjectId | IUser;
  friendId: string | Types.ObjectId | IUser;
}
