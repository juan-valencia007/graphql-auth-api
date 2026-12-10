export const userTypeDefs = `#graphql
  enum Role { USER ADMIN }

  type User {
    id: ID!
    username: String!
    email: String!
    role: Role!
    isActive: Boolean!
    deletedAt: String
    profile: Profile
    createdAt: String!
  }

  type AuthPayload { token: String! user: User! }

  input RegisterInput {
    username: String!
    email: String!
    password: String!
    firstName: String!
    lastName: String!
    phone: String
  }

  input LoginInput { email: String! password: String! }

  extend type Query {
    me: User!
    users: [User!]!
  }

  extend type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    deactivateUser(userId: ID!): User!
  }
`;
