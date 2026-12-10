
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';

export function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function signToken(user) {
  return jwt.sign({ userId: user._id.toString() }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

export async function getUserFromAuthHeader(authorization) {
  if (!authorization?.startsWith('Bearer ')) return null;

  try {
    const payload = verifyToken(authorization.slice(7));
    return User.findOne({ _id: payload.userId, isActive: true });
  } catch {
    return null;
  }
}
