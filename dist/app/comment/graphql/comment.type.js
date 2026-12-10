"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLCommentWithRepliesResponse = exports.GQLCommentWithRepliesType = exports.GQLCommentType = void 0;
const index_1 = require("graphql/type/index");
const user_type_1 = require("../../user/graphql/user.type");
const post_type_1 = require("../../post/graphql/post.type");
exports.GQLCommentType = new index_1.GraphQLObjectType({
    name: "CommentQuery",
    fields: {
        id: { type: index_1.GraphQLID },
        content: { type: index_1.GraphQLString },
        userId: { type: user_type_1.GQLUserType },
        postId: { type: post_type_1.GQLPostType },
        commentsCount: { type: index_1.GraphQLInt },
    },
});
exports.GQLCommentWithRepliesType = new index_1.GraphQLObjectType({
    name: "CommentWithRepliesQuery",
    fields: {
        comment: { type: exports.GQLCommentType },
        replies: { type: new index_1.GraphQLList(exports.GQLCommentType) },
    },
});
exports.GQLCommentWithRepliesResponse = new index_1.GraphQLObjectType({
    name: "CommentWithRepliesResponse",
    fields: {
        message: { type: index_1.GraphQLString },
        success: { type: index_1.GraphQLBoolean },
        data: { type: exports.GQLCommentWithRepliesType },
    },
});
