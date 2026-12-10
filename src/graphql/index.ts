import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from "graphql/type/index";
import { GQLUserResolver } from "../app/user/graphql/user.resolve";
import { GQLUserType } from "../app/user/graphql/user.type";
import { createHandler } from "graphql-http/lib/use/express";
import { addPostResolver } from "../app/post/graphql/post.resolve";
import { GQLPOSTResponse } from "../app/post/graphql/post.type";
import { GQLCommentWithRepliesResponse } from "../app/comment/graphql/comment.type";
import { getCommentWithReplies } from "../app/comment/graphql/comment.resolve";

const query = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    getUserProfile: {
      type: GQLUserType,
      args: {
        id: { type: GraphQLID },
      },
      resolve: GQLUserResolver,
    },
    getCommentWithReplies: {
      type: GQLCommentWithRepliesResponse,
      args: {
        commentId: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: getCommentWithReplies,
    },
  },
});
const mutation = new GraphQLObjectType({
  name: "RootMutation",
  fields: {
    addPost: {
      type: GQLPOSTResponse,
      args: {
        content: { type: new GraphQLNonNull(GraphQLString) },
        allowComments: { type: GraphQLBoolean },
      },
      resolve: addPostResolver,
    },
  },
});
const schema = new GraphQLSchema({
  query,
  mutation,
});

export const GQLHandler = createHandler({
  schema,
  context: (req) => {
    return { headers: req.headers };
  },
});
