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
exports.AuthService = void 0;
const user_repository_1 = require("../../user/repository/user.repository");
const errors_1 = require("../../user/errors");
const hash_1 = require("../utils/hash");
const otp_1 = require("../../../lib/utils/otp");
const errors_2 = require("../errors");
const token_1 = require("../utils/token");
const google_auth_1 = require("../../../lib/utils/google.auth");
const tsyringe_1 = require("tsyringe");
const tokens_1 = require("../../../lib/di/tokens");
const firebase_1 = require("../../../pkg/notification/firebase");
const notification_repository_1 = require("../../notification/repository/notification.repository");
const notification_interface_1 = require("../../notification/interface/notification.interface");
let AuthService = class AuthService {
    userRepository;
    notificationProvider;
    cacheProvider;
    firebaseProvider;
    notificationRepository;
    constructor(userRepository, notificationProvider, cacheProvider, firebaseProvider, notificationRepository) {
        this.userRepository = userRepository;
        this.notificationProvider = notificationProvider;
        this.cacheProvider = cacheProvider;
        this.firebaseProvider = firebaseProvider;
        this.notificationRepository = notificationRepository;
    }
    async register(userData) {
        const userExist = await this.userRepository.findByEmail(userData.email);
        if (userExist)
            throw errors_1.userAlreadyExist;
        userData.password = await (0, hash_1.hashPassword)(userData.password);
        const createdUser = await this.userRepository.create(userData);
        const otpCode = (0, otp_1.generateOtp)();
        await this.cacheProvider.set(`register-otp:${userData.email}`, otpCode, 300);
        await this.notificationProvider.send(userData.email, "Verification code", `Your verification code is ${otpCode}`);
        return createdUser;
    }
    async verifyAccount(email, code) {
        const user = await this.userRepository.findByEmail(email);
        if (!user)
            throw errors_1.userNotExist;
        if (user.isVerified === true)
            throw errors_1.userAlreadyVerified;
        const cachedOtp = await this.cacheProvider.get(`register-otp:${email}`);
        if (cachedOtp === "0")
            throw errors_2.optExpired;
        if (cachedOtp !== code)
            throw errors_2.invalidCode;
        const updatedUser = await this.userRepository.update({ email: email }, {
            isVerified: true,
        }, { returnDocument: "after" });
        await this.cacheProvider.del(`register-otp:${email}`);
        return updatedUser;
    }
    async login(email, password, fcmToken) {
        const incorrectPasswordCache = await this.cacheProvider.get(`incorrectPasswordCacheKey:${email}`);
        if (incorrectPasswordCache === "0")
            throw errors_2.blockedLogin;
        const user = await this.userRepository.findByEmail(email);
        if (!user)
            throw errors_1.userNotExist;
        if (user.isVerified === false)
            throw errors_1.userNotVerified;
        const match = await (0, hash_1.comparePassword)(password, user.password);
        if (!match) {
            const ttlRemaining = await this.cacheProvider.ttl(`incorrectPasswordCacheKey:${email}`);
            const attempts = Number(incorrectPasswordCache) ?? 5;
            const ttl = ttlRemaining === -2 ? 5 * 60 : ttlRemaining;
            await this.cacheProvider.set(`incorrectPasswordCacheKey:${email}`, (attempts - 1).toString(), ttl);
            throw errors_2.incorrectPassword;
        }
        await this.cacheProvider.del(`incorrectPasswordCacheKey:${email}`);
        if (fcmToken) {
            await this.userRepository.update({ _id: user.id }, { $addToSet: { fcmTokens: fcmToken } }, {});
            await this.firebaseProvider.send(fcmToken, "Social-app", "Helloo again");
            await this.notificationRepository.create({
                senderId: user._id,
                targetId: user._id,
                message: "User logged in successfully",
                isRead: false,
                type: notification_interface_1.INotificationType.LOGIN,
            });
        }
        const accessToken = (0, token_1.generateAccessToken)({
            id: user._id,
            email: user.email,
            name: user.username,
        });
        const refreshToken = (0, token_1.generateRefreshToken)({
            id: user._id,
            email: user.email,
            name: user.username,
        });
        return { accessToken, refreshToken, user };
    }
    async refreshToken(refreshToken) {
        if (!refreshToken) {
            throw errors_2.noToken;
        }
        const user = await (0, token_1.decodeToken)(refreshToken);
        if (!user) {
            throw errors_2.invalidRefreshToken;
        }
        const accessToken = (0, token_1.generateAccessToken)({
            id: user.id,
            email: user.email,
            name: user.name,
        });
        return accessToken;
    }
    async loginWithGoogle(idToken) {
        const payload = await (0, google_auth_1.verifyGoogleToken)(idToken);
        if (payload === undefined)
            throw errors_2.invalidGoogleLogin;
        const user = await this.userRepository.findByEmail(payload.email);
        if (user) {
            const accessToken = (0, token_1.generateAccessToken)({
                id: user._id,
                email: user.email,
                name: user.username,
            });
            const refreshToken = (0, token_1.generateRefreshToken)({
                id: user._id,
                email: user.email,
                name: user.username,
            });
            return { accessToken, refreshToken };
        }
        const createdUser = await this.userRepository.create({
            email: payload.email,
            username: payload.name,
            provider: 1,
            isVerified: true,
        });
        const accessToken = (0, token_1.generateAccessToken)({
            id: createdUser._id,
            email: createdUser.email,
            username: createdUser.username,
        });
        const refreshToken = (0, token_1.generateRefreshToken)({
            id: createdUser._id,
            email: createdUser.email,
            username: createdUser.username,
        });
        return { accessToken, refreshToken };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)(tokens_1.TOKENS.UserRepository)),
    __param(1, (0, tsyringe_1.inject)(tokens_1.TOKENS.MailjetProvider)),
    __param(2, (0, tsyringe_1.inject)(tokens_1.TOKENS.CacheProvider)),
    __param(3, (0, tsyringe_1.inject)(tokens_1.TOKENS.FirebaseProvider)),
    __param(4, (0, tsyringe_1.inject)(tokens_1.TOKENS.NotificationRepository)),
    __metadata("design:paramtypes", [user_repository_1.UserRepository, Object, Object, firebase_1.FirebaseProvider, notification_repository_1.NotificationRepository])
], AuthService);
