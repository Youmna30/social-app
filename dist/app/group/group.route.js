"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const guard_1 = require("../../lib/auth/guard");
const container_1 = __importDefault(require("../../lib/di/container"));
const tokens_1 = require("../../lib/di/tokens");
const groupRouter = (0, express_1.Router)();
const groupController = container_1.default.resolve(tokens_1.TOKENS.GroupController);
groupRouter.post("/create", guard_1.authGuard, groupController.createGroup);
groupRouter.get("/my-groups", guard_1.authGuardHeader, groupController.getGroups);
exports.default = groupRouter;
