import container from "../../../lib/di/container";
import { TOKENS } from "../../../lib/di/tokens";
import { PostService } from "../service/post.service";
import { createPostDto } from "../dto/post.dto";
import z from "zod";
import { Types } from "mongoose";
import { AppError } from "../../../pkg/error/error";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../../../lib/config/env";
import { graphQLAuthGuard } from "../../../lib/auth/guard";
import { Validator } from "../../../lib/validation/validation";

const postService = container.resolve<PostService>(TOKENS.PostService);

export async function addPostResolver(
  parent: any,
  args: z.infer<typeof createPostDto>,
  context: any,
) {
  try {
    const user = graphQLAuthGuard(context);
    const validatedData = Validator.validate(createPostDto, args);

    const post = await postService.createPost({
      ...validatedData,
      userId: user.id,
    });
    return { message: "Post created successfully", success: true, post };
  } catch (error) {
    throw error;
  }
}
