"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FollowService = void 0;
const tsyringe_1 = require("tsyringe");
const errors_1 = require("../../user/errors");
const user_repository_1 = require("../../user/repository/user.repository");
const errors_2 = require("../errors");
const follow_repository_1 = require("../repository/follow.repository");
const tokens_1 = require("../../../lib/di/tokens");
const notification_repository_1 = require("../../notification/repository/notification.repository");
const mongoose_1 = require("mongoose");
const notification_interface_1 = require("../../notification/interface/notification.interface");
const friend_list_repository_1 = require("../../friend-list/repository/friend-list.repository");
let FollowService = class FollowService {
    followRepository;
    userRepository;
    notificationRepository;
    cacheProvider;
    friendListRepository;
    constructor(followRepository, userRepository, notificationRepository, cacheProvider, friendListRepository) {
        this.followRepository = followRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
        this.cacheProvider = cacheProvider;
        this.friendListRepository = friendListRepository;
    }
    async followUser(data) {
        const key = `friends:${data.followingId}`;
        const isFriend = await this.cacheProvider.sIsMember(key, data.followerId);
        if (isFriend)
            throw errors_2.alreadyFriends;
        if (data.followerId === data.followingId)
            throw errors_2.noFollowYourself;
        const checkFollower = await this.userRepository.getOne({
            _id: data.followerId,
        });
        if (!checkFollower)
            throw errors_1.userNotExist;
        const checkFollowing = await this.userRepository.getOne({
            _id: data.followingId,
        });
        if (!checkFollowing)
            throw errors_1.userNotExist;
        const checkFollow = await this.followRepository.getOne({
            $or: [
                { followerId: data.followerId, followingId: data.followingId },
                { followingId: data.followerId, followerId: data.followingId },
            ],
        });
        if (checkFollow)
            throw errors_2.followExists;
        const follow = await this.followRepository.create(data);
        await this.notificationRepository.create({
            senderId: new mongoose_1.Types.ObjectId(data.followingId),
            recipientId: new mongoose_1.Types.ObjectId(data.followerId),
            targetId: new mongoose_1.Types.ObjectId(follow._id),
            message: `${checkFollowing.username} has followed you`,
            type: notification_interface_1.INotificationType.FOLLOW_REQUEST,
            isRead: false,
        });
        return follow;
    }
    async unfollowUser(userId, followId) {
        const checkFollow = await this.followRepository.getOne({ _id: followId });
        if (!checkFollow)
            throw errors_2.NoFollowExists;
        if (checkFollow.followerId != userId)
            throw errors_2.notAllowedToUnfollow;
        await this.followRepository.delete(checkFollow._id);
        const notification = await this.notificationRepository.getOne({
            senderId: new mongoose_1.Types.ObjectId(checkFollow.followingId),
            recipientId: new mongoose_1.Types.ObjectId(checkFollow.followerId),
            type: notification_interface_1.INotificationType.FOLLOW_REQUEST,
            targetId: new mongoose_1.Types.ObjectId(checkFollow._id),
        });
        if (notification) {
            await this.notificationRepository.delete(notification._id);
        }
    }
    async acceptFollow(userId, followId) {
        const follow = await this.followRepository.getOne({ _id: followId });
        if (!follow)
            throw errors_2.NoFollowExists;
        if (follow.followerId != userId)
            throw errors_2.notAllowedToAccept;
        await this.followRepository.delete(followId);
        await this.friendListRepository.create({
            userId: follow.followingId,
            friendId: follow.followerId,
        });
        const key1 = `friends:${userId}`;
        const key2 = `friends:${follow.followingId}`;
        await this.cacheProvider.sAdd(key1, follow.followingId);
        await this.cacheProvider.sAdd(key2, userId);
    }
};
exports.FollowService = FollowService;
exports.FollowService = FollowService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.FollowRepository)),
    __param(1, (0, tsyringe_1.inject)(tokens_1.TOKENS.UserRepository)),
    __param(2, (0, tsyringe_1.inject)(tokens_1.TOKENS.NotificationRepository)),
    __param(3, (0, tsyringe_1.inject)(tokens_1.TOKENS.CacheProvider)),
    __param(4, (0, tsyringe_1.inject)(tokens_1.TOKENS.FriendListRepository)),
    __metadata("design:paramtypes", [follow_repository_1.FollowRepository, user_repository_1.UserRepository, notification_repository_1.NotificationRepository, Object, friend_list_repository_1.FriendListRepository])
], FollowService);
