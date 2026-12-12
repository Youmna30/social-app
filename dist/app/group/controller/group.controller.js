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
exports.GroupController = void 0;
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
const group_service_1 = require("../service/group.service");
const validation_1 = require("../../../lib/validation/validation");
const group_dto_1 = require("../dto/group.dto");
let GroupController = class GroupController {
    groupService;
    constructor(groupService) {
        this.groupService = groupService;
    }
    createGroup = async (req, res, next) => {
        const groupData = validation_1.Validator.validate(group_dto_1.createGroupDto, req.body);
        const userId = req.user?.id;
        const group = await this.groupService.createGroup(userId, groupData);
        res.status(201).send({
            message: "Group created successfully",
            success: true,
            data: group,
        });
        try {
        }
        catch (error) {
            next(error);
        }
    };
    getGroups = async (req, res, next) => {
        const userId = req.user?.id;
        const groups = await this.groupService.getGroups(userId);
        res.status(201).send({
            message: "Group retrieved successfully",
            success: true,
            data: { groups },
        });
        try {
        }
        catch (error) {
            next(error);
        }
    };
};
exports.GroupController = GroupController;
exports.GroupController = GroupController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.GroupService)),
    __metadata("design:paramtypes", [group_service_1.GroupService])
], GroupController);
