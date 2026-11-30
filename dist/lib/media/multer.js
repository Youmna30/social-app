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
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadSingleFile = uploadSingleFile;
exports.uploadArrayFiles = uploadArrayFiles;
exports.uploadFields = uploadFields;
const multer_1 = __importStar(require("multer"));
const error_1 = require("../../pkg/error/error");
const file_validation_1 = require("./file.validation");
function multerUpload(allowedTypes = file_validation_1.allowedFiles.image) {
    return (0, multer_1.default)({
        fileFilter: function (req, file, cb) {
            if (!allowedTypes.includes(file.mimetype)) {
                return cb(new error_1.AppError("Invalid file type", 400));
            }
            cb(null, true);
        },
        storage: (0, multer_1.diskStorage)({}),
    });
}
function uploadSingleFile(fieldName, allowedTypes = file_validation_1.allowedFiles.image) {
    return multerUpload(allowedTypes).single(fieldName);
}
function uploadArrayFiles(fieldName, maxCount) {
    return multerUpload().array(fieldName, maxCount);
}
function uploadFields(fields) {
    return multerUpload().fields(fields);
}
