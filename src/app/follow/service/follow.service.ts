import { inject, injectable } from "tsyringe";
import { userNotExist } from "../../user/errors";
import { UserRepository } from "../../user/repository/user.repository";
import { followExists, NoFollowExists, noFollowYourself } from "../errors";
import { IFollow } from "../Interface/follow.interface";
import { FollowRepository } from "../repository/follow.repository";
import { TOKENS } from "../../../lib/di/tokens";
import { NotificationRepository } from "../../notification/repository/notification.repository";
import { Types } from "mongoose";
import { INotificationType } from "../../notification/interface/notification.interface";

@injectable()
export class FollowService {
  constructor(
    @inject(TOKENS.FollowRepository)
    private readonly followRepository: FollowRepository,
    @inject(TOKENS.UserRepository)
    private readonly userRepository: UserRepository,
    @inject(TOKENS.NotificationRepository)
    private readonly notificationRepository: NotificationRepository,
  ) {}
  async followUser(data: IFollow) {
    const checkFollow = await this.followRepository.getOne(data);
    if (checkFollow) throw followExists;
    if (data.followerId === data.followingId) throw noFollowYourself;
    const checkFollower = await this.userRepository.getOne({
      _id: data.followerId,
    });
    const checkFollowing = await this.userRepository.getOne({
      _id: data.followingId,
    });
    if (!checkFollower) throw userNotExist;
    if (!checkFollowing) throw userNotExist;
    const follow = await this.followRepository.create(data);
    await this.notificationRepository.create({
      userId: new Types.ObjectId(data.followingId),
      targetUserId: new Types.ObjectId(data.followerId),
      message: `${checkFollowing.username} has followed you`,
      type: INotificationType.FOLLOW_REQUEST,
      isRead: false,
    });
    return follow;
  }
  async unfollowUser(data: IFollow) {
    const checkFollow = await this.followRepository.getOne(data);
    if (!checkFollow) throw NoFollowExists;
    await this.followRepository.delete(checkFollow._id);
    const notification = await this.notificationRepository.getOne({
      userId: new Types.ObjectId(data.followingId),
      targetUserId: new Types.ObjectId(data.followerId),
      type: INotificationType.FOLLOW_REQUEST,
    });
    if (notification) {
      await this.notificationRepository.delete(notification._id);
    }
  }
}
