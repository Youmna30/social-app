import { Router } from "express";
import { authGuard } from "../../lib/auth/guard";
import { TOKENS } from "../../lib/di/tokens";
import container from "../../lib/di/container";
import { UserController } from "./controller/user.controller";
import { uploadSingleFile } from "../../lib/media/multer";

const userRouter = Router();
const userController = container.resolve<UserController>(TOKENS.UserController);
userRouter.get("/get-profile", authGuard, userController.getProfile);
userRouter.put("/update-profile", authGuard, userController.updateProfile);
userRouter.put("/change-privacy", authGuard, userController.changePrivacy);
userRouter.get("/search-users", authGuard, userController.searchUsers);
userRouter.put(
  "/upload-profile-picture",
  authGuard,
  uploadSingleFile("pp"),
  userController.uploadProfilePicture,
);
userRouter.delete(
  "/delete-profile-picture",
  authGuard,
  userController.deleteProfilePicture,
);
export default userRouter;
