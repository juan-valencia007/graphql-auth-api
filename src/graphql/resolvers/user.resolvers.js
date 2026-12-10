import mongoose from 'mongoose';
import { GraphQLError } from 'graphql';
import { User } from '../../models/User.js';
import { Profile } from '../../models/Profile.js';
import { AccessLog } from '../../models/AccessLog.js';
import { hashPassword, comparePassword, signToken } from '../../utils/auth.js';
import { requireAuth, requireAdmin } from '../../utils/guards.js';

function badInput(message) {
  throw new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } });
}

export const userResolvers = {
  Query: {
    me: (_parent, _args, context) => requireAuth(context),
    users: async (_parent, _args, context) => {
      requireAdmin(context);
      return User.find().sort({ createdAt: -1 });
    },
  },
  Mutation: {
    register: async (_parent, { input }) => {
      const username = input.username.trim();
      const email = input.email.trim().toLowerCase();
      const firstName = input.firstName.trim();
      const lastName = input.lastName.trim();
      const phone = input.phone?.trim() || '';

      if (!username || !email || !firstName || !lastName) badInput('All required fields must be filled');
      if (input.password.length < 6) badInput('Password must be at least 6 characters long');

      const existingUser = await User.findOne({ $or: [{ email }, { username }] });
      if (existingUser) badInput('Username or email is already registered');

      const user = await User.create({
        username,
        email,
        password: await hashPassword(input.password),
        role: 'USER',
      });

      try {
        await Profile.create({ user: user._id, firstName, lastName, phone });
      } catch (error) {
        await User.findByIdAndDelete(user._id);
        throw error;
      }

      return { token: signToken(user), user };
    },
    login: async (_parent, { input }) => {
      const email = input.email.trim().toLowerCase();
      const user = await User.findOne({ email });

      if (!user) {
        await AccessLog.create({ email, status: 'FAILED', reason: 'Invalid credentials' });
        throw new GraphQLError('Invalid credentials', { extensions: { code: 'UNAUTHENTICATED' } });
      }

      if (!user.isActive) {
        await AccessLog.create({ user: user._id, email, status: 'FAILED', reason: 'User deactivated' });
        throw new GraphQLError('User account is deactivated', { extensions: { code: 'FORBIDDEN' } });
      }

      const isValidPassword = await comparePassword(input.password, user.password);
      if (!isValidPassword) {
        await AccessLog.create({ user: user._id, email, status: 'FAILED', reason: 'Invalid credentials' });
        throw new GraphQLError('Invalid credentials', { extensions: { code: 'UNAUTHENTICATED' } });
      }

      await AccessLog.create({ user: user._id, email, status: 'SUCCESS' });
      return { token: signToken(user), user };
    },
    deactivateUser: async (_parent, { userId }, context) => {
      const admin = requireAdmin(context);
      if (!mongoose.Types.ObjectId.isValid(userId)) badInput('Invalid user ID');
      if (admin._id.toString() === userId) badInput('You cannot deactivate your own account');

      const user = await User.findById(userId);
      if (!user) throw new GraphQLError('User not found', { extensions: { code: 'NOT_FOUND' } });
      if (!user.isActive) badInput('User is already deactivated');

      user.isActive = false;
      user.deletedAt = new Date();
      await user.save();
      return user;
    },
  },
  User: {
    profile: async (parent) => await Profile.findOne({ user: parent._id }).exec(),
    createdAt: (parent) => parent.createdAt.toISOString(),
    deletedAt: (parent) => (parent.deletedAt ? parent.deletedAt.toISOString() : null),
  },
};
