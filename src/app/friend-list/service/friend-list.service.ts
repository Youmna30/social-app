import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { FriendListRepository } from "../repository/friend-list.repository";
import { IUser } from "../../user/interface/user.interface";
import { HydratedDocument } from "mongoose";

@injectable()
export class FriendListService {
  constructor(
    @inject(TOKENS.FriendListRepository)
    private readonly friendListRepository: FriendListRepository,
  ) {}
  async getFriends(userId: string) {
    const friends = await this.friendListRepository.getAll(
      {
        $or: [{ userId: userId }, { friendId: userId }],
      },

      {
        lean: true,
        populate: [
          { path: "userId", select: "-password" },
          { path: "friendId", select: "-password" },
        ],
      },
    );
    return friends.map((f) => {
      if ((f.userId as HydratedDocument<IUser>)._id.equals(userId)) {
        const { userId, ...rest } = f;
        return { ...rest, friend: rest.friendId, friendId: undefined };
      }
      if ((f.friendId as HydratedDocument<IUser>)._id.equals(userId)) {
        const { friendId, ...rest } = f;
        return { ...rest, friend: rest.userId, userId: undefined };
      }
    });
  }
}
