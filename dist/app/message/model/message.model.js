"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Message = void 0;
const mongoose_1 = require("mongoose");
const message_interface_1 = require("../interface/message.interface");
const messageSchema = new mongoose_1.Schema({
    text: { type: String, required: true },
    from: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    to: { type: mongoose_1.Schema.Types.ObjectId, refPath: "onModel" },
    onModel: { type: String, required: true, enum: message_interface_1.OnModel },
}, {
    timestamps: true,
});
exports.Message = (0, mongoose_1.model)("Message", messageSchema);
