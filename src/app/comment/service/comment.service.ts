import { Types } from "mongoose";
import { IComment } from "../interface/comment.interface";
import { CommentRepository } from "../repository/comment.repository";
import { UserRepository } from "../../user/repository/user.repository";

import { PostRepository } from "../../post/repository/post.repository";

import {
  noComment,
  noCommentAllowed,
  unAuthorisedCommentDelete,
  unAuthorisedCommentUpdate,
  unVerifiedNotAllowed,
} from "../errors";
import { userNotExist } from "../../user/errors";
import { noPost } from "../../post/errors";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class CommentService {
  constructor(
    @inject(TOKENS.CommentRepository)
    private readonly commentRepository: CommentRepository,
    @inject(TOKENS.UserRepository)
    private readonly userRepository: UserRepository,
    @inject(TOKENS.PostRepository)
    private readonly postRepository: PostRepository,
  ) {}

  async createComment(commentData: IComment) {
    const user = await this.userRepository.getOne({ _id: commentData.userId });
    if (!user) throw userNotExist;
    if (!user.isVerified) throw unVerifiedNotAllowed;
    const post = await this.postRepository.getOne({ _id: commentData.postId });
    if (!post) throw noPost;
    if (!post.allowComments) throw noCommentAllowed;
    const createdComment = await this.commentRepository.create(commentData);
    await this.postRepository.update(
      { _id: commentData.postId },
      { $inc: { commentsCount: 1 } },
      {},
    );
    return createdComment;
  }
  async deleteComment(commentId: Types.ObjectId, userId: Types.ObjectId) {
    const comment = await this.commentRepository.getOne({ _id: commentId });
    if (!comment) throw noComment;
    if (comment.userId != userId) throw unAuthorisedCommentDelete;

    //delete the comment with replies if any
    const repliesCount = (
      await this.commentRepository.getAll({ parentId: commentId })
    ).length;
    await this.commentRepository.deleteMany({
      $or: [{ _id: commentId }, { parentId: commentId }],
    });
    //decrement the commentsCount of the comment after deleting the comment and its replies
    await this.commentRepository.update(
      { _id: comment.parentId },
      {
        $inc: {
          commentsCount: (comment.commentsCount as number) - repliesCount,
        },
      },
      {},
    );
    await this.postRepository.update(
      { _id: comment.postId },
      { $inc: { commentsCount: -1 } },
      {},
    );
  }
  async getComment(commentId: Types.ObjectId) {
    const comment = await this.commentRepository.getOne({ _id: commentId });
    if (!comment) throw noComment;
    return comment;
  }
  async getAllPostComments(postId: Types.ObjectId) {
    const comments = await this.commentRepository.getAll({ postId: postId });
    return comments;
  }
  async updateComment(
    commentId: Types.ObjectId,
    updatedData: Partial<IComment>,
    userId: Types.ObjectId,
  ) {
    const comment = await this.commentRepository.getOne({ _id: commentId });
    if (!comment) throw noComment;
    if (comment.userId != userId) throw unAuthorisedCommentUpdate;
    const updatedComment = await this.commentRepository.update(
      { _id: commentId },
      updatedData,
      { returnDocument: "after" },
    );
    return updatedComment;
  }
  async createReply(
    commentData: Partial<IComment>,
    parentCommentId: Types.ObjectId,
  ) {
    const user = await this.userRepository.getOne({ _id: commentData.userId });
    if (!user) throw userNotExist;
    if (!user.isVerified) throw unVerifiedNotAllowed;
    const parentComment = await this.commentRepository.getOne({
      _id: parentCommentId,
    });
    if (!parentComment) throw noComment;
    const post = await this.postRepository.getOne({
      _id: parentComment.postId,
    });
    if (!post) throw noPost;
    if (!post.allowComments) throw noCommentAllowed;
    const createdReply = await this.commentRepository.create({
      content: commentData.content as string,
      userId: commentData.userId as Types.ObjectId,
      postId: parentComment.postId,
      parentId: parentCommentId,
    });
    await this.commentRepository.update(
      { _id: parentCommentId },
      { $inc: { commentsCount: 1 } },
      {},
    );
    return createdReply;
  }
  async getCommentWithReplies(commentId: Types.ObjectId) {
    const comment = await this.commentRepository.getOne({ _id: commentId });
    if (!comment) throw noComment;
    const replies = await this.commentRepository.getAll({
      parentId: commentId,
    });
    return { comment, replies };
  }
  async getPostWithCommentsWithReplies(postId: Types.ObjectId) {
    // 1. Fetch main comments
    const comments = await this.commentRepository.getAll({
      postId,
      parentId: null,
    });

    // 2. Fetch replies for each main comment
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await this.commentRepository.getAll({
          parentId: comment._id,
        });

        return {
          ...comment.toObject(),
          replies,
        };
      }),
    );

    return commentsWithReplies;
  }
}
