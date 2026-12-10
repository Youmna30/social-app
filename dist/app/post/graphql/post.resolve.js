"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addPostResolver = addPostResolver;
const container_1 = __importDefault(require("../../../lib/di/container"));
const tokens_1 = require("../../../lib/di/tokens");
const post_dto_1 = require("../dto/post.dto");
const guard_1 = require("../../../lib/auth/guard");
const validation_1 = require("../../../lib/validation/validation");
const postService = container_1.default.resolve(tokens_1.TOKENS.PostService);
async function addPostResolver(parent, args, context) {
    try {
        const user = (0, guard_1.graphQLAuthGuard)(context);
        const validatedData = validation_1.Validator.validate(post_dto_1.createPostDto, args);
        const post = await postService.createPost({
            ...validatedData,
            userId: user.id,
        });
        return { message: "Post created successfully", success: true, post };
    }
    catch (error) {
        throw error;
    }
}
