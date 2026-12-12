import { Router } from "express";
import authRouter from "./app/auth/auth.route";
import userRouter from "./app/user/user.route";
import followRouter from "./app/follow/follow.route";
import { postRouter } from "./app/post/post.route";
import { commentRouter } from "./app/comment/comment.route";
import notificationRouter from "./app/notification/notification.route";
import { GQLHandler } from "./graphql";
import groupRouter from "./app/group/group.route";
import friendListRouter from "./app/friend-list/friend-list.route";
import messageRouter from "./app/message/message.route";

export const router = Router();
router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/", followRouter);
router.use("/post", postRouter);
router.use("/comment", commentRouter);
router.use("/notification", notificationRouter);
router.use("/group", groupRouter);
router.use("/friend", friendListRouter);
router.use("/message", messageRouter);

router.all("/graphql", GQLHandler);
