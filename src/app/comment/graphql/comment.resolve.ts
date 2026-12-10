import z from "zod";
import { validateCommentId } from "../dto/comment.dto";
import container from "../../../lib/di/container";
import { CommentService } from "../service/comment.service";
import { TOKENS } from "../../../lib/di/tokens";
import { graphQLAuthGuard } from "../../../lib/auth/guard";
import { Validator } from "../../../lib/validation/validation";
import { Types } from "mongoose";

const commentService = container.resolve<CommentService>(TOKENS.CommentService);

export async function getCommentWithReplies(
  parent: any,
  args: z.infer<typeof validateCommentId>,
  context: any,
) {
  try {
    graphQLAuthGuard(context);
    const commentId = Validator.validate(validateCommentId, args).commentId;

    const commentWithReplies = await commentService.getCommentWithReplies(
      commentId as unknown as Types.ObjectId,
      {
        populate: [{ path: "userId", select: "-password" }, { path: "postId" }],
      },
    );
    return {
      message: "Comment with replies fetched successfully",
      success: true,
      data: commentWithReplies,
    };
  } catch (error) {
    throw error;
  }
}
