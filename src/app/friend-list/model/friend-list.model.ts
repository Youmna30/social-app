import { Schema, model } from "mongoose";
import { IFriendList } from "../Interface/friend-list.interface";

const friendListSchema = new Schema<IFriendList>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    friendId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const FriendList = model<IFriendList>("FriendList", friendListSchema);
