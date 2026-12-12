"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageController = void 0;
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
const message_service_1 = require("../service/message.service");
let MessageController = class MessageController {
    messageService;
    constructor(messageService) {
        this.messageService = messageService;
    }
    getPrivateMessages = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const friendId = req.params.friendId;
            const messages = await this.messageService.getPrivateMessages(userId, friendId);
            res.status(200).send({
                message: "Messages retrieved successfully",
                success: true,
                data: { messages },
            });
        }
        catch (error) {
            next(error);
        }
    };
    getGroupMessages = async (req, res, next) => {
        try {
            const userId = req.user?.id;
            const groupId = req.params.groupId;
            const messages = await this.messageService.getGroupMessages(userId, groupId);
            res.status(200).send({
                message: "Messages retrieved successfully",
                success: true,
                data: { messages },
            });
        }
        catch (error) {
            next(error);
        }
    };
};
exports.MessageController = MessageController;
exports.MessageController = MessageController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.MessageService)),
    __metadata("design:paramtypes", [message_service_1.MessageService])
], MessageController);
