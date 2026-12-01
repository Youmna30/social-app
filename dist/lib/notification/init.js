"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.firebaseProvider = exports.mailjetProvider = void 0;
const firebase_1 = require("../../pkg/notification/firebase");
const mailjet_1 = require("../../pkg/notification/mailjet");
const env_js_1 = require("../config/env.js");
const fs_1 = __importDefault(require("fs"));
exports.mailjetProvider = new mailjet_1.MailjetProvider({
    apiKey: env_js_1.env.mailjet.apiKey,
    apiSecret: env_js_1.env.mailjet.apiSecret,
    fromEmail: env_js_1.env.mailjet.fromEmail,
    fromName: env_js_1.env.mailjet.fromName,
});
const firebaseConfig = JSON.parse(fs_1.default.readFileSync("src/lib/config/youmna-social-app-firebase-adminsdk-fbsvc-48780b6e03.json", { encoding: "utf-8" }));
exports.firebaseProvider = new firebase_1.FirebaseProvider(firebaseConfig);
