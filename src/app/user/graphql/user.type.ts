import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLInt,
  GraphQLObjectType,
  GraphQLString,
} from "graphql/type/index";

export const GQLUserType = new GraphQLObjectType({
  name: "UserQuery",
  fields: {
    id: { type: GraphQLID },
    username: { type: GraphQLString },
    email: { type: GraphQLString },
    password: { type: GraphQLString },
    provider: { type: GraphQLInt },
    isVerified: { type: GraphQLBoolean },
    isPrivate: { type: GraphQLBoolean },
    gender: { type: GraphQLInt },
  },
});
