import { inject, injectable } from "tsyringe";
import { userNotExist } from "../../user/errors";
import { UserRepository } from "../../user/repository/user.repository";
import {
  alreadyFriends,
  followExists,
  NoFollowExists,
  noFollowYourself,
  notAllowedToAccept,
  notAllowedToUnfollow,
} from "../errors";
import { IFollow } from "../Interface/follow.interface";
import { FollowRepository } from "../repository/follow.repository";
import { TOKENS } from "../../../lib/di/tokens";
import { NotificationRepository } from "../../notification/repository/notification.repository";
import { Types } from "mongoose";
import { INotificationType } from "../../notification/interface/notification.interface";
import { ICacheProvider } from "../../../pkg/cache/cache.interface";
import { FriendListRepository } from "../../friend-list/repository/friend-list.repository";

@injectable()
export class FollowService {
  constructor(
    @inject(TOKENS.FollowRepository)
    private readonly followRepository: FollowRepository,
    @inject(TOKENS.UserRepository)
    private readonly userRepository: UserRepository,
    @inject(TOKENS.NotificationRepository)
    private readonly notificationRepository: NotificationRepository,
    @inject(TOKENS.CacheProvider)
    private readonly cacheProvider: ICacheProvider,
    @inject(TOKENS.FriendListRepository)
    private readonly friendListRepository: FriendListRepository,
  ) {}
  async followUser(data: IFollow) {
    const key = `friends:${data.followingId}`;
    const isFriend = await this.cacheProvider.sIsMember(key, data.followerId);
    if (isFriend) throw alreadyFriends;

    if (data.followerId === data.followingId) throw noFollowYourself;
    const checkFollower = await this.userRepository.getOne({
      _id: data.followerId,
    });
    if (!checkFollower) throw userNotExist;
    const checkFollowing = await this.userRepository.getOne({
      _id: data.followingId,
    });
    if (!checkFollowing) throw userNotExist;

    const checkFollow = await this.followRepository.getOne({
      $or: [
        { followerId: data.followerId, followingId: data.followingId },
        { followingId: data.followerId, followerId: data.followingId },
      ],
    });
    if (checkFollow) throw followExists;

    const follow = await this.followRepository.create(data);
    await this.notificationRepository.create({
      senderId: new Types.ObjectId(data.followingId),
      recipientId: new Types.ObjectId(data.followerId),
      targetId: new Types.ObjectId(follow._id),
      message: `${checkFollowing.username} has followed you`,
      type: INotificationType.FOLLOW_REQUEST,
      isRead: false,
    });
    return follow;
  }
  async unfollowUser(userId: string, followId: string) {
    const checkFollow = await this.followRepository.getOne({ _id: followId });
    if (!checkFollow) throw NoFollowExists;
    if (checkFollow.followerId != userId) throw notAllowedToUnfollow;
    await this.followRepository.delete(checkFollow._id);
    const notification = await this.notificationRepository.getOne({
      senderId: new Types.ObjectId(checkFollow.followingId),
      recipientId: new Types.ObjectId(checkFollow.followerId),
      type: INotificationType.FOLLOW_REQUEST,
      targetId: new Types.ObjectId(checkFollow._id),
    });
    if (notification) {
      await this.notificationRepository.delete(notification._id);
    }
  }
  async acceptFollow(userId: string, followId: string) {
    const follow = await this.followRepository.getOne({ _id: followId });
    if (!follow) throw NoFollowExists;
    if (follow.followerId != userId) throw notAllowedToAccept;
    await this.followRepository.delete(followId as unknown as Types.ObjectId);
    await this.friendListRepository.create({
      userId: follow.followingId,
      friendId: follow.followerId,
    });
    const key1 = `friends:${userId}`;
    const key2 = `friends:${follow.followingId}`;

    await this.cacheProvider.sAdd(key1, follow.followingId);
    await this.cacheProvider.sAdd(key2, userId);
  }
}
