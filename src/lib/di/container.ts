import { container } from "tsyringe";
import { TOKENS } from "./tokens";
import { UserService } from "../../app/user/service/user.service";
import { UserRepository } from "../../app/user/repository/user.repository";
import { UserController } from "../../app/user/controller/user.controller";
import { AuthService } from "../../app/auth/service/auth.service";
import { AuthController } from "../../app/auth/controller/auth.controller";
import { FollowService } from "../../app/follow/service/follow.service";
import { FollowRepository } from "../../app/follow/repository/follow.repository";
import { FollowController } from "../../app/follow/controller/follow.controller";
import { PostService } from "../../app/post/service/post.service";
import { PostController } from "../../app/post/controller/post.controller";
import { PostRepository } from "../../app/post/repository/post.repository";
import { cacheProvider } from "../cache/init";
import { firebaseProvider, mailjetProvider } from "../notification/init";
import { CommentRepository } from "../../app/comment/repository/comment.repository";
import { CommentService } from "../../app/comment/service/comment.service";
import { CommentController } from "../../app/comment/controller/comment.controller";
import { s3CloudProvider } from "../cloud/init";
import { NotificationRepository } from "../../app/notification/repository/notification.repository";
import { NotificationService } from "../../app/notification/service/notification.service";
import { NotificationController } from "../../app/notification/controller/notification.controller";
import { FriendListRepository } from "../../app/friend-list/repository/friend-list.repository";
import { GroupRepository } from "../../app/group/repository/group.repository";
import { MessageRepository } from "../../app/message/repository/message.repository";
import { GroupController } from "../../app/group/controller/group.controller";
import { GroupService } from "../../app/group/service/group.service";
import { FriendListService } from "../../app/friend-list/service/friend-list.service";
import { FriendListController } from "../../app/friend-list/controller/friend-list.controller";
import { MessageService } from "../../app/message/service/message.service";
import { MessageController } from "../../app/message/controller/message.controller";

container.registerSingleton<UserService>(TOKENS.UserService, UserService);
container.registerSingleton<UserRepository>(
  TOKENS.UserRepository,
  UserRepository,
);
container.registerSingleton<UserController>(
  TOKENS.UserController,
  UserController,
);
container.registerSingleton<AuthService>(TOKENS.AuthService, AuthService);
container.registerSingleton<AuthController>(
  TOKENS.AuthController,
  AuthController,
);

container.registerSingleton<FollowService>(TOKENS.FollowService, FollowService);
container.registerSingleton<FollowRepository>(
  TOKENS.FollowRepository,
  FollowRepository,
);
container.registerSingleton<FollowController>(
  TOKENS.FollowController,
  FollowController,
);
container.registerSingleton<PostService>(TOKENS.PostService, PostService);
container.registerSingleton<PostController>(
  TOKENS.PostController,
  PostController,
);
container.registerSingleton<PostRepository>(
  TOKENS.PostRepository,
  PostRepository,
);
container.registerSingleton<CommentRepository>(
  TOKENS.CommentRepository,
  CommentRepository,
);
container.registerSingleton<CommentService>(
  TOKENS.CommentService,
  CommentService,
);
container.registerSingleton<CommentController>(
  TOKENS.CommentController,
  CommentController,
);
container.registerSingleton(
  TOKENS.NotificationRepository,
  NotificationRepository,
);
container.registerSingleton(TOKENS.NotificationService, NotificationService);

container.registerSingleton(
  TOKENS.NotificationController,
  NotificationController,
);
container.registerSingleton(TOKENS.FriendListRepository, FriendListRepository);
container.registerSingleton(TOKENS.FriendListService, FriendListService);
container.registerSingleton(TOKENS.FriendListController, FriendListController);

container.registerSingleton(TOKENS.GroupRepository, GroupRepository);
container.registerSingleton(TOKENS.GroupController, GroupController);
container.registerSingleton(TOKENS.GroupService, GroupService);

container.registerSingleton(TOKENS.MessageRepository, MessageRepository);
container.registerSingleton(TOKENS.MessageService, MessageService);
container.registerSingleton(TOKENS.MessageController, MessageController);

container.registerInstance(TOKENS.CacheProvider, cacheProvider);
container.registerInstance(TOKENS.MailjetProvider, mailjetProvider);
container.registerInstance(TOKENS.S3CloudProvider, s3CloudProvider);
container.registerInstance(TOKENS.FirebaseProvider, firebaseProvider);

export default container;
