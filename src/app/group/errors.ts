import { AppError } from "../../pkg/error/error";

export const noGroupFound = new AppError("No Group Found", 404);
