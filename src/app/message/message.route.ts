import { Router } from "express";
import { authGuardHeader } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/tokens";
import { MessageController } from "./controller/message.controller";

const messageRouter = Router();
const messageController = container.resolve<MessageController>(
  TOKENS.MessageController,
);

messageRouter.get(
  "/private/:friendId",
  authGuardHeader,
  messageController.getPrivateMessages,
);
messageRouter.get(
  "/group/:groupId",
  authGuardHeader,
  messageController.getGroupMessages,
);
export default messageRouter;
