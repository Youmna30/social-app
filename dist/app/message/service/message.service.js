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
exports.MessageService = void 0;
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
const message_repository_1 = require("../repository/message.repository");
const friend_list_repository_1 = require("../../friend-list/repository/friend-list.repository");
const errors_1 = require("../../friend-list/errors");
const message_interface_1 = require("../interface/message.interface");
const user_repository_1 = require("../../user/repository/user.repository");
const group_repository_1 = require("../../group/repository/group.repository");
const errors_2 = require("../../group/errors");
let MessageService = class MessageService {
    messageRepository;
    friendListRepository;
    userRepository;
    groupRepository;
    constructor(messageRepository, friendListRepository, userRepository, groupRepository) {
        this.messageRepository = messageRepository;
        this.friendListRepository = friendListRepository;
        this.userRepository = userRepository;
        this.groupRepository = groupRepository;
    }
    async createPrivateMessage(text, to, from) {
        const areFriends = await this.friendListRepository.getOne({
            $or: [
                { userId: from, friendId: to },
                { userId: to, friendId: from },
            ],
        });
        if (!areFriends)
            throw errors_1.noFriends;
        const message = await this.messageRepository.create({
            text,
            from,
            to,
            onModel: message_interface_1.OnModel.User,
        });
        const user = await this.userRepository.getOne({ _id: from });
        message.from = user;
        return message;
    }
    async createGroupMessage(text, groupId, from) {
        const isGroup = await this.groupRepository.getOne({
            _id: groupId,
        });
        if (!isGroup)
            throw errors_2.noGroupFound;
        const message = await this.messageRepository.create({
            text,
            from,
            to: groupId,
            onModel: message_interface_1.OnModel.Group,
        });
        const user = await this.userRepository.getOne({ _id: from });
        message.from = user;
        return message;
    }
    async getPrivateMessages(userId, friendId) {
        const messages = await this.messageRepository.getAll({
            $or: [
                { from: userId, to: friendId },
                { to: userId, from: friendId },
            ],
        }, {
            populate: [
                { path: "from", select: "-password" },
                { path: "to", select: "-password" },
            ],
        });
        return messages;
    }
    async getGroupMessages(userId, groupId) {
        const messages = await this.messageRepository.getAll({
            to: groupId,
        }, {
            populate: [{ path: "from", select: "-password" }, { path: "to" }],
        });
        return messages;
    }
};
exports.MessageService = MessageService;
exports.MessageService = MessageService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.MessageRepository)),
    __param(1, (0, tsyringe_1.inject)(tokens_1.TOKENS.FriendListRepository)),
    __param(2, (0, tsyringe_1.inject)(tokens_1.TOKENS.UserRepository)),
    __param(3, (0, tsyringe_1.inject)(tokens_1.TOKENS.GroupRepository)),
    __metadata("design:paramtypes", [message_repository_1.MessageRepository, friend_list_repository_1.FriendListRepository, user_repository_1.UserRepository, group_repository_1.GroupRepository])
], MessageService);
