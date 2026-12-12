"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const socketAuth = (socket, next) => {
    try {
        const token = socket.handshake.auth.token;
        if (!token)
            return next(new Error("Unauthorized"));
        const user = jsonwebtoken_1.default.verify(token, env_1.env.jwt.secretAccessKey);
        socket.data.user = user;
        next();
    }
    catch (error) {
        next(new Error("Unauthorized"));
    }
};
exports.socketAuth = socketAuth;
