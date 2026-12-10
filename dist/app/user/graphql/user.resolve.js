"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLUserResolver = void 0;
const container_1 = __importDefault(require("../../../lib/di/container"));
const tokens_1 = require("../../../lib/di/tokens");
const userService = container_1.default.resolve(tokens_1.TOKENS.UserService);
const GQLUserResolver = async function (parents, args) {
    const user = await userService.getProfile(args.id);
    return user;
};
exports.GQLUserResolver = GQLUserResolver;
