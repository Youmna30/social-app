"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGroupDto = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = require("zod");
exports.createGroupDto = zod_1.z.object({
    name: zod_1.z.string().trim().min(1).max(100),
    roomId: zod_1.z.string().trim().min(1).max(100).optional(),
    users: zod_1.z.array(zod_1.z
        .string()
        .refine((id) => mongoose_1.Types.ObjectId.isValid(id), {
        error: "Invalid user ID",
    })
        .transform((id) => new mongoose_1.Types.ObjectId(id))),
    admins: zod_1.z
        .array(zod_1.z
        .string()
        .refine((id) => mongoose_1.Types.ObjectId.isValid(id), {
        error: "Invalid admin ID",
    })
        .transform((id) => new mongoose_1.Types.ObjectId(id)))
        .optional(),
});
