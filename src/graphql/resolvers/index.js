
import { userResolvers } from './user.resolvers.js';
import { profileResolvers } from './profile.resolvers.js';

export const resolvers = {
  Query: { ...userResolvers.Query },
  Mutation: { ...userResolvers.Mutation, ...profileResolvers.Mutation },
  User: userResolvers.User,
  Profile: profileResolvers.Profile,
};
