"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noFriends = void 0;
const error_1 = require("../../pkg/error/error");
exports.noFriends = new error_1.AppError("You aren't friends", 403);
