"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noGroupFound = void 0;
const error_1 = require("../../pkg/error/error");
exports.noGroupFound = new error_1.AppError("No Group Found", 404);
