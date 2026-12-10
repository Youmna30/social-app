import { Types } from "mongoose";
import { IUser } from "../../user/interface/user.interface";
import { IPost } from "../../post/interface/post.interface";

export interface IComment {
  content: string;
  userId: Types.ObjectId;
  postId: Types.ObjectId;
  isDeleted?: boolean;
  parentId?: Types.ObjectId;
  commentsCount?: number;
  reactionsCount?: number;
}
