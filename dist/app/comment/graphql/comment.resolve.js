"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCommentWithReplies = getCommentWithReplies;
const comment_dto_1 = require("../dto/comment.dto");
const container_1 = __importDefault(require("../../../lib/di/container"));
const tokens_1 = require("../../../lib/di/tokens");
const guard_1 = require("../../../lib/auth/guard");
const validation_1 = require("../../../lib/validation/validation");
const commentService = container_1.default.resolve(tokens_1.TOKENS.CommentService);
async function getCommentWithReplies(parent, args, context) {
    try {
        (0, guard_1.graphQLAuthGuard)(context);
        const commentId = validation_1.Validator.validate(comment_dto_1.validateCommentId, args).commentId;
        const commentWithReplies = await commentService.getCommentWithReplies(commentId, {
            populate: [{ path: "userId", select: "-password" }, { path: "postId" }],
        });
        return {
            message: "Comment with replies fetched successfully",
            success: true,
            data: commentWithReplies,
        };
    }
    catch (error) {
        throw error;
    }
}
