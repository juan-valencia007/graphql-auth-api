import { GraphQLError } from 'graphql';
import { Profile } from '../../models/Profile.js';
import { requireAuth } from '../../utils/guards.js';

export const profileResolvers = {
  Mutation: {
    updateMyProfile: async (_parent, { input }, context) => {
      const user = requireAuth(context);
      const updates = {};

      if (input.firstName !== undefined) updates.firstName = input.firstName.trim();
      if (input.lastName !== undefined) updates.lastName = input.lastName.trim();
      if (input.phone !== undefined) updates.phone = input.phone.trim();

      const profile = await Profile.findOneAndUpdate(
        { user: user._id },
        updates,
        { new: true, runValidators: true },
      );

      if (!profile) {
        throw new GraphQLError('Profile not found', { extensions: { code: 'NOT_FOUND' } });
      }

      return profile;
    },
  },
  Profile: {
    createdAt: (parent) => parent.createdAt.toISOString(),
    updatedAt: (parent) => parent.updatedAt.toISOString(),
  },
};
