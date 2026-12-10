"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLHandler = void 0;
const index_1 = require("graphql/type/index");
const user_resolve_1 = require("../app/user/graphql/user.resolve");
const user_type_1 = require("../app/user/graphql/user.type");
const express_1 = require("graphql-http/lib/use/express");
const post_resolve_1 = require("../app/post/graphql/post.resolve");
const post_type_1 = require("../app/post/graphql/post.type");
const comment_type_1 = require("../app/comment/graphql/comment.type");
const comment_resolve_1 = require("../app/comment/graphql/comment.resolve");
const query = new index_1.GraphQLObjectType({
    name: "RootQuery",
    fields: {
        getUserProfile: {
            type: user_type_1.GQLUserType,
            args: {
                id: { type: index_1.GraphQLID },
            },
            resolve: user_resolve_1.GQLUserResolver,
        },
        getCommentWithReplies: {
            type: comment_type_1.GQLCommentWithRepliesResponse,
            args: {
                commentId: { type: new index_1.GraphQLNonNull(index_1.GraphQLID) },
            },
            resolve: comment_resolve_1.getCommentWithReplies,
        },
    },
});
const mutation = new index_1.GraphQLObjectType({
    name: "RootMutation",
    fields: {
        addPost: {
            type: post_type_1.GQLPOSTResponse,
            args: {
                content: { type: new index_1.GraphQLNonNull(index_1.GraphQLString) },
                allowComments: { type: index_1.GraphQLBoolean },
            },
            resolve: post_resolve_1.addPostResolver,
        },
    },
});
const schema = new index_1.GraphQLSchema({
    query,
    mutation,
});
exports.GQLHandler = (0, express_1.createHandler)({
    schema,
    context: (req) => {
        return { headers: req.headers };
    },
});
