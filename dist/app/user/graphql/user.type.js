"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLUserType = void 0;
const index_1 = require("graphql/type/index");
exports.GQLUserType = new index_1.GraphQLObjectType({
    name: "UserQuery",
    fields: {
        id: { type: index_1.GraphQLID },
        username: { type: index_1.GraphQLString },
        email: { type: index_1.GraphQLString },
        password: { type: index_1.GraphQLString },
        provider: { type: index_1.GraphQLInt },
        isVerified: { type: index_1.GraphQLBoolean },
        isPrivate: { type: index_1.GraphQLBoolean },
        gender: { type: index_1.GraphQLInt },
    },
});
