import { AppError } from "../../pkg/error/error";

export const userNotExist = new AppError("User isn't existed", 404);
export const userNotVerified = new AppError("User isn't verified", 403);
export const userAlreadyVerified = new AppError(
  "User is already verified",
  400,
);
export const userAlreadyExist = new AppError("User already exists", 409);
export const noUsers = new AppError("No Users available", 404);
export const noProfilePicture = new AppError(
  "No profile picture for this user",
  400,
);
