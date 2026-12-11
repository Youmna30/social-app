import { AppError } from "../../pkg/error/error";

export const followExists = new AppError("Follow is already existed", 409);
export const NoFollowExists = new AppError("Follow isn't existed", 404);
export const noFollowYourself = new AppError("You Can't follow yourself", 409);
export const alreadyFriends = new AppError("Already friends", 400);
export const notAllowedToAccept = new AppError(
  "You are'nt allowed to accept the follow",
  403,
);
export const notAllowedToUnfollow = new AppError(
  "You are'nt allowed to decline the follow",
  403,
);
