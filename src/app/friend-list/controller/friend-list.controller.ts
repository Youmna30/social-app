import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { Request, Response, NextFunction } from "express";
import { FriendListService } from "../service/friend-list.service";

@injectable()
export class FriendListController {
  constructor(
    @inject(TOKENS.FriendListService)
    private readonly friendListService: FriendListService,
  ) {}

  getFriends = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const friends = await this.friendListService.getFriends(userId);
    res.status(201).send({
      message: "Friends retrieved successfully",
      success: true,
      data: { friends },
    });
    try {
    } catch (error) {
      next(error);
    }
  };
}
