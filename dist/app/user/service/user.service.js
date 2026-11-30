"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const tsyringe_1 = require("tsyringe");
const errors_1 = require("../errors");
const user_repository_1 = require("../repository/user.repository");
const tokens_1 = require("../../../lib/di/tokens");
const fs = __importStar(require("fs"));
let UserService = class UserService {
    userRepository;
    cloudProvider;
    constructor(userRepository, cloudProvider) {
        this.userRepository = userRepository;
        this.cloudProvider = cloudProvider;
    }
    async getProfile(id) {
        const user = await this.userRepository.getOne({ _id: id });
        if (!user)
            throw errors_1.userNotExist;
        return user;
    }
    async updateProfile(id, updateData) {
        const user = await this.userRepository.getOne({ _id: id });
        if (!user)
            throw errors_1.userNotExist;
        const updatedUser = await this.userRepository.update({ _id: id }, updateData, { returnDocument: "after" });
        return updatedUser;
    }
    async changePrivacy(id) {
        const user = await this.userRepository.getOne({ _id: id });
        const updatedUser = await this.userRepository.update({ _id: id }, { isPrivate: !user?.isPrivate }, { returnDocument: "after" });
        return updatedUser;
    }
    async search(data) {
        const filter = { ...data };
        if (data.username) {
            filter.username = {
                $regex: data.username,
                $options: "i",
            };
        }
        if (data.email) {
            filter.email = data.email;
        }
        if (data.username) {
            filter.username = {
                $regex: data.username,
                $options: "i",
            };
        }
        const users = await this.userRepository.getAll(filter);
        return users;
    }
    async uploadProfilePicture(file, userId) {
        file.buffer = fs.readFileSync(file.path);
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}`);
        const updatedUser = await this.userRepository.update({ _id: userId }, { profilePicture: key }, { returnDocument: "after" });
        return updatedUser;
    }
    async deletedProfilePicture(userId) {
        const user = await this.userRepository.getOne({ _id: userId });
        if (!user?.profilePicture)
            throw errors_1.noProfilePicture;
        await this.cloudProvider.deleteFile(user.profilePicture);
        const updatedUser = await this.userRepository.update({ _id: userId }, { $unset: { profilePicture: 1 } }, { returnDocument: "after" });
        return updatedUser;
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.UserRepository)),
    __param(1, (0, tsyringe_1.inject)(tokens_1.TOKENS.S3CloudProvider)),
    __metadata("design:paramtypes", [user_repository_1.UserRepository, Object])
], UserService);
