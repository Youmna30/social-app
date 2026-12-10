import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql/type/index";
import { GQLUserType } from "../../user/graphql/user.type";
import { GQLPostType } from "../../post/graphql/post.type";

export const GQLCommentType = new GraphQLObjectType({
  name: "CommentQuery",
  fields: {
    id: { type: GraphQLID },
    content: { type: GraphQLString },
    userId: { type: GQLUserType },
    postId: { type: GQLPostType },
    commentsCount: { type: GraphQLInt },
  },
});
export const GQLCommentWithRepliesType = new GraphQLObjectType({
  name: "CommentWithRepliesQuery",
  fields: {
    comment: { type: GQLCommentType },
    replies: { type: new GraphQLList(GQLCommentType) },
  },
});

export const GQLCommentWithRepliesResponse = new GraphQLObjectType({
  name: "CommentWithRepliesResponse",
  fields: {
    message: { type: GraphQLString },
    success: { type: GraphQLBoolean },
    data: { type: GQLCommentWithRepliesType },
  },
});
