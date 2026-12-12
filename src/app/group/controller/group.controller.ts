import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { GroupService } from "../service/group.service";
import { Request, Response, NextFunction } from "express";
import { Validator } from "../../../lib/validation/validation";
import { createGroupDto } from "../dto/group.dto";
import { Types } from "mongoose";

@injectable()
export class GroupController {
  constructor(
    @inject(TOKENS.GroupService) private readonly groupService: GroupService,
  ) {}

  createGroup = async (req: Request, res: Response, next: NextFunction) => {
    const groupData = Validator.validate(createGroupDto, req.body);
    const userId = req.user?.id;
    const group = await this.groupService.createGroup(userId, groupData);
    res.status(201).send({
      message: "Group created successfully",
      success: true,
      data: group,
    });
    try {
    } catch (error) {
      next(error);
    }
  };
  getGroups = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const groups = await this.groupService.getGroups(userId);
    res.status(201).send({
      message: "Group retrieved successfully",
      success: true,
      data: { groups },
    });
    try {
    } catch (error) {
      next(error);
    }
  };
}
