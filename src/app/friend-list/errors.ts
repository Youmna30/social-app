import { AppError } from "../../pkg/error/error";

export const noFriends = new AppError("You aren't friends", 403);
