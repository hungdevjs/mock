import crypto from 'crypto';
import { generateToken } from '../utils/auth.js';

export const login = ({ username, password }) => {
  if (!username.trim() || !password.trim()) throw new Error('Bad credential');

  const user = {
    id: crypto.randomUUIDv7(),
    username,
  };

  const token = generateToken(user);

  return { user, token };
};

export const getMe = (user) => {
  return user;
};
