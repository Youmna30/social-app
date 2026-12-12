import { Router } from "express";
import { authGuardHeader } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/tokens";
import { FriendListController } from "./controller/friend-list.controller";

const friendListRouter = Router();
const friendListController = container.resolve<FriendListController>(
  TOKENS.FriendListController,
);

friendListRouter.get(
  "/my-friends",
  authGuardHeader,
  friendListController.getFriends,
);

export default friendListRouter;
