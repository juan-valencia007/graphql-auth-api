
import { userTypeDefs } from './user.typeDefs.js';
import { profileTypeDefs } from './profile.typeDefs.js';

const baseTypeDefs = `#graphql
  type Query
  type Mutation
`;

export const typeDefs = [baseTypeDefs, userTypeDefs, profileTypeDefs];
