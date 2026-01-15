import { mergeResolvers } from "@graphql-tools/merge";
import { userResolvers } from "./user.resolver.js";
import { postResolver } from "./post.resolver.js";

export const resolvers = mergeResolvers([
  userResolvers,
  postResolver,
]);