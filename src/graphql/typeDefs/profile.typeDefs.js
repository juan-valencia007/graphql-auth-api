export const profileTypeDefs = `#graphql
  type Profile {
    id: ID!
    firstName: String!
    lastName: String!
    phone: String
    createdAt: String!
    updatedAt: String!
  }

  input UpdateProfileInput {
    firstName: String
    lastName: String
    phone: String
  }

  extend type Mutation {
    updateMyProfile(input: UpdateProfileInput!): Profile!
  }
`;
