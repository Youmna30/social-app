import { noToken } from "../../app/auth/errors";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.js";
import { NextFunction, Request, Response } from "express";

export function authGuard(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies.access_token;
    if (!token) throw noToken;
    req.user = jwt.verify(token, env.jwt.secretAccessKey) as JwtPayload;
    next();
  } catch (error) {
    next(error);
  }
}
export function authGuardHeader(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw noToken;
    req.user = jwt.verify(token, env.jwt.secretAccessKey) as JwtPayload;
    next();
  } catch (error) {
    next(error);
  }
}

export const graphQLAuthGuard = (context: any) => {
  try {
    const token = context.headers.authorization?.split(" ")[1];
    if (!token) throw noToken;
    const user = jwt.verify(token, env.jwt.secretAccessKey) as JwtPayload;
    return user;
  } catch (error) {
    throw error;
  }
};
