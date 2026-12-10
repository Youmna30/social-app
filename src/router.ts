import { Router } from "express";
import authRouter from "./app/auth/auth.route";
import userRouter from "./app/user/user.route";
import followRouter from "./app/follow/follow.route";
import { postRouter } from "./app/post/post.route";
import { commentRouter } from "./app/comment/comment.route";
import notificationRouter from "./app/notification/notification.route";
import { GQLHandler } from "./graphql";

export const router = Router();
router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/", followRouter);
router.use("/post", postRouter);
router.use("/comment", commentRouter);
router.use("/notification", notificationRouter);
router.all("/graphql", GQLHandler);
