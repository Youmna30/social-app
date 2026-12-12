import { Router } from "express";
import { authGuard, authGuardHeader } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/tokens";
import { GroupController } from "./controller/group.controller";

const groupRouter = Router();
const groupController = container.resolve<GroupController>(
  TOKENS.GroupController,
);

groupRouter.post("/create", authGuard, groupController.createGroup);
groupRouter.get("/my-groups", authGuardHeader, groupController.getGroups);

export default groupRouter;
