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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupService = void 0;
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
const group_repository_1 = require("../repository/group.repository");
const crypto_1 = __importDefault(require("crypto"));
let GroupService = class GroupService {
    groupRepository;
    constructor(groupRepository) {
        this.groupRepository = groupRepository;
    }
    async createGroup(userId, groupData) {
        groupData.users.push(userId);
        const group = await this.groupRepository.create({
            name: groupData.name,
            users: groupData.users,
            admins: [userId],
            roomId: crypto_1.default.randomUUID(),
        });
        return group;
    }
    async getGroups(userId) {
        const groups = await this.groupRepository.getAll({
            users: { $in: [userId] },
        });
        return groups;
    }
};
exports.GroupService = GroupService;
exports.GroupService = GroupService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.GroupRepository)),
    __metadata("design:paramtypes", [group_repository_1.GroupRepository])
], GroupService);
