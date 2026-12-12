import { Server } from "socket.io";
import { Server as HttpServer } from "http";
import { socketAuth } from "./socket.auth";
import { registerChat } from "../../app/message/socket-io/socket";

export function initSocket(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });
  io.use(socketAuth);
  io.on("connection", (socket) => {
    console.log("one user connected");
    console.log(socket.id);
    socket.join(`user:${socket.data.user.id}`);
    registerChat(socket, io);
    socket.on("disconnect", (reason) => {
      console.log("User disconnected:", socket.id, reason);
    });
  });
}
