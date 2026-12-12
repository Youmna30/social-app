import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { MessageRepository } from "../repository/message.repository";
import { FriendListRepository } from "../../friend-list/repository/friend-list.repository";
import { noFriends } from "../../friend-list/errors";
import { OnModel } from "../interface/message.interface";
import { UserRepository } from "../../user/repository/user.repository";
import { IUser } from "../../user/interface/user.interface";
import { GroupRepository } from "../../group/repository/group.repository";
import { noGroupFound } from "../../group/errors";

@injectable()
export class MessageService {
  constructor(
    @inject(TOKENS.MessageRepository)
    private readonly messageRepository: MessageRepository,
    @inject(TOKENS.FriendListRepository)
    private readonly friendListRepository: FriendListRepository,
    @inject(TOKENS.UserRepository)
    private readonly userRepository: UserRepository,
    @inject(TOKENS.GroupRepository)
    private readonly groupRepository: GroupRepository,
  ) {}
  async createPrivateMessage(text: string, to: string, from: string) {
    const areFriends = await this.friendListRepository.getOne({
      $or: [
        { userId: from, friendId: to },
        { userId: to, friendId: from },
      ],
    });
    if (!areFriends) throw noFriends;
    const message = await this.messageRepository.create({
      text,
      from,
      to,
      onModel: OnModel.User,
    });
    const user = await this.userRepository.getOne({ _id: from });
    message.from = user as IUser;
    return message;
  }
  async createGroupMessage(text: string, groupId: string, from: string) {
    const isGroup = await this.groupRepository.getOne({
      _id: groupId,
    });
    if (!isGroup) throw noGroupFound;
    const message = await this.messageRepository.create({
      text,
      from,
      to: groupId,
      onModel: OnModel.Group,
    });
    const user = await this.userRepository.getOne({ _id: from });
    message.from = user as IUser;
    return message;
  }
  async getPrivateMessages(userId: string, friendId: string) {
    const messages = await this.messageRepository.getAll(
      {
        $or: [
          { from: userId, to: friendId },
          { to: userId, from: friendId },
        ],
      },
      {
        populate: [
          { path: "from", select: "-password" },
          { path: "to", select: "-password" },
        ],
      },
    );
    return messages;
  }
  async getGroupMessages(userId: string, groupId: string) {
    const messages = await this.messageRepository.getAll(
      {
        to: groupId,
      },
      {
        populate: [{ path: "from", select: "-password" }, { path: "to" }],
      },
    );
    return messages;
  }
}
