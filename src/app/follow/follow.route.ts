import { Router } from "express";
import { authGuard } from "../../lib/auth/guard";
import { FollowController } from "./controller/follow.controller";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/tokens";

const followRouter = Router();
const followController = container.resolve<FollowController>(
  TOKENS.FollowController,
);

followRouter.post("/follow", authGuard, followController.follow);
followRouter.post("/unfollow/:followId", authGuard, followController.unFollow);
followRouter.post(
  "/accept-follow/:followId",
  authGuard,
  followController.acceptFollow,
);

export default followRouter;
