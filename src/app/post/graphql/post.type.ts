import {
  GraphQLString,
  GraphQLBoolean,
  GraphQLObjectType,
  GraphQLID,
} from "graphql/type/index";
import { GQLUserType } from "../../user/graphql/user.type";

export const GQLPostType = new GraphQLObjectType({
  name: "PostQuery",
  fields: {
    id: { type: GraphQLID },
    content: { type: GraphQLString },
    allowComments: { type: GraphQLBoolean },
    user: { type: GQLUserType },
  },
});
export const GQLPOSTResponse = new GraphQLObjectType({
  name: "PostResponse",
  fields: {
    message: { type: GraphQLString },
    success: { type: GraphQLBoolean },
    post: { type: GQLPostType },
  },
});
