
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { typeDefs } from './graphql/typeDefs/index.js';
import { resolvers } from './graphql/resolvers/index.js';
import { getUserFromAuthHeader } from './utils/auth.js';

async function startServer() {
  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
    plugins: [ApolloServerPluginLandingPageLocalDefault()],
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: env.port, host: '0.0.0.0' },
    context: async ({ req }) => ({
      user: await getUserFromAuthHeader(req.headers.authorization),
    }),
  });

  console.log(`GraphQL server ready at ${url}`);
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
