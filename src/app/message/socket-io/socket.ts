import { Server, Socket } from "socket.io";
import container from "../../../lib/di/container";
import { MessageService } from "../service/message.service";
import { TOKENS } from "../../../lib/di/tokens";
import { GroupService } from "../../group/service/group.service";

const messageService = container.resolve<MessageService>(TOKENS.MessageService);
const groupService = container.resolve<GroupService>(TOKENS.GroupService);

interface IPrivateMessage {
  text: string;
  to: string;
}
interface IGroupMessage {
  text: string;
  groupId: string;
}
interface ITyping {
  to?: string;
  groupId?: string;
}
export async function registerChat(socket: Socket, io: Server) {
  const me = { id: socket.data.user.id, username: socket.data.user.name };
  const myGroups = await groupService.getGroups(me.id);
  myGroups.forEach((g) => {
    socket.join(`group:${g._id}`);
  });
  socket.on("private:send", async (data: IPrivateMessage) => {
    const message = await messageService.createPrivateMessage(
      data.text,
      data.to,
      me.id,
    );
    io.to(`user:${data.to}`)
      .to(`user:${me.id}`)
      .emit("private:message", message);
  });
  socket.on("group:send", async (data: IGroupMessage) => {
    const message = await messageService.createGroupMessage(
      data.text,
      data.groupId,
      me.id,
    );
    io.to(`group:${data.groupId}`).emit("group:message", message);
  });
  socket.on("typing", (data: ITyping) => {
    if (data.to) io.to(`user:${data.to}`).emit("typing", { from: me });
    if (data.groupId)
      io.to(`group:${data.groupId}`).emit("typing", {
        from: me,
        groupId: data.groupId,
      });
  });
}
