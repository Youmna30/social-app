import { ExtendedError, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const socketAuth = (
  socket: Socket,
  next: (err?: ExtendedError | undefined) => void,
) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("Unauthorized"));
    const user = jwt.verify(token, env.jwt.secretAccessKey);
    socket.data.user = user;
    next();
  } catch (error) {
    next(new Error("Unauthorized"));
  }
};
