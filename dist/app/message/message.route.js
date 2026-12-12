"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const guard_1 = require("../../lib/auth/guard");
const container_1 = __importDefault(require("../../lib/di/container"));
const tokens_1 = require("../../lib/di/tokens");
const messageRouter = (0, express_1.Router)();
const messageController = container_1.default.resolve(tokens_1.TOKENS.MessageController);
messageRouter.get("/private/:friendId", guard_1.authGuardHeader, messageController.getPrivateMessages);
messageRouter.get("/group/:groupId", guard_1.authGuardHeader, messageController.getGroupMessages);
exports.default = messageRouter;
