"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChat = registerChat;
const container_1 = __importDefault(require("../../../lib/di/container"));
const tokens_1 = require("../../../lib/di/tokens");
const messageService = container_1.default.resolve(tokens_1.TOKENS.MessageService);
const groupService = container_1.default.resolve(tokens_1.TOKENS.GroupService);
async function registerChat(socket, io) {
    const me = { id: socket.data.user.id, username: socket.data.user.name };
    const myGroups = await groupService.getGroups(me.id);
    myGroups.forEach((g) => {
        socket.join(`group:${g._id}`);
    });
    socket.on("private:send", async (data) => {
        const message = await messageService.createPrivateMessage(data.text, data.to, me.id);
        io.to(`user:${data.to}`)
            .to(`user:${me.id}`)
            .emit("private:message", message);
    });
    socket.on("group:send", async (data) => {
        const message = await messageService.createGroupMessage(data.text, data.groupId, me.id);
        io.to(`group:${data.groupId}`).emit("group:message", message);
    });
    socket.on("typing", (data) => {
        if (data.to)
            io.to(`user:${data.to}`).emit("typing", { from: me });
        if (data.groupId)
            io.to(`group:${data.groupId}`).emit("typing", {
                from: me,
                groupId: data.groupId,
            });
    });
}
