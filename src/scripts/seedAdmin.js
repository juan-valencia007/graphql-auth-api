
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Profile } from '../models/Profile.js';
import { hashPassword } from '../utils/auth.js';

async function seedAdmin() {
  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  const email = (process.env.ADMIN_EMAIL || 'admin@example.com').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin1234!';

  await connectDB();
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    console.log(`Admin user already exists: ${existing.email} (${existing.role})`);
    return;
  }

  const user = await User.create({
    username,
    email,
    password: await hashPassword(password),
    role: 'ADMIN',
  });

  await Profile.create({ user: user._id, firstName: 'System', lastName: 'Admin', phone: '' });
  console.log(`Admin user created: ${user.email}`);
}

seedAdmin()
  .catch((error) => {
    console.error('Failed to seed admin:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
