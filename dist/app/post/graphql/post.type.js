"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLPOSTResponse = exports.GQLPostType = void 0;
const index_1 = require("graphql/type/index");
const user_type_1 = require("../../user/graphql/user.type");
exports.GQLPostType = new index_1.GraphQLObjectType({
    name: "PostQuery",
    fields: {
        id: { type: index_1.GraphQLID },
        content: { type: index_1.GraphQLString },
        allowComments: { type: index_1.GraphQLBoolean },
        user: { type: user_type_1.GQLUserType },
    },
});
exports.GQLPOSTResponse = new index_1.GraphQLObjectType({
    name: "PostResponse",
    fields: {
        message: { type: index_1.GraphQLString },
        success: { type: index_1.GraphQLBoolean },
        post: { type: exports.GQLPostType },
    },
});
