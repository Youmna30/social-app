import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { MessageService } from "../service/message.service";
import { Request, Response, NextFunction } from "express";

@injectable()
export class MessageController {
  constructor(
    @inject(TOKENS.MessageService)
    private readonly messageService: MessageService,
  ) {}
  getPrivateMessages = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const friendId = req.params.friendId as string;
      const messages = await this.messageService.getPrivateMessages(
        userId,
        friendId,
      );
      res.status(200).send({
        message: "Messages retrieved successfully",
        success: true,
        data: { messages },
      });
    } catch (error) {
      next(error);
    }
  };
  getGroupMessages = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const groupId = req.params.groupId as string;
      const messages = await this.messageService.getGroupMessages(
        userId,
        groupId,
      );
      res.status(200).send({
        message: "Messages retrieved successfully",
        success: true,
        data: { messages },
      });
    } catch (error) {
      next(error);
    }
  };
}
