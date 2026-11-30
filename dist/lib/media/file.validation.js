"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileValidation = exports.allowedFiles = void 0;
const file_type_1 = require("file-type");
const fs_1 = __importDefault(require("fs"));
const error_js_1 = require("../../pkg/error/error.js");
exports.allowedFiles = {
    image: ["image/jpeg", "image/png"],
    video: ["video/mp4"],
    audio: ["audio/mp3"],
    file: ["application/pdf", "application/msword"],
};
// Middleware to validate file type by magic number (file signatures)
const fileValidation = (allowedTypes = exports.allowedFiles.image) => {
    return async (req, res, next) => {
        try {
            if (req.file?.size > 5 * 1024 * 1024) {
                throw new error_js_1.AppError("File size exceeds limit", 400);
            }
            // get the file path
            const filePath = req.file?.path;
            // read the file and return buffer
            const buffer = fs_1.default.readFileSync(filePath);
            // get the file type
            const type = await (0, file_type_1.fileTypeFromBuffer)(buffer);
            // validate
            if (!type || !allowedTypes.includes(type.mime)) {
                fs_1.default.unlinkSync(filePath); // delete the file if invalid
                return next(new error_js_1.AppError("Invalid file type", 400));
            }
            return next();
        }
        catch (error) {
            return next(error);
        }
    };
};
exports.fileValidation = fileValidation;
