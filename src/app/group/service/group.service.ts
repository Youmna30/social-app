import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { GroupRepository } from "../repository/group.repository";
import { IGroup } from "../interface/group.interface";
import crypto from "crypto";
import { Types } from "mongoose";

@injectable()
export class GroupService {
  constructor(
    @inject(TOKENS.GroupRepository)
    private readonly groupRepository: GroupRepository,
  ) {}
  async createGroup(userId: string, groupData: IGroup) {
    groupData.users.push(userId);
    const group = await this.groupRepository.create({
      name: groupData.name,
      users: groupData.users,
      admins: [userId],
      roomId: crypto.randomUUID(),
    });
    return group;
  }
  async getGroups(userId: string) {
    const groups = await this.groupRepository.getAll({
      users: { $in: [userId] },
    });
    return groups;
  }
}
