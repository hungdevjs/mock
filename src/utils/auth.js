import jwt from 'jsonwebtoken';

import envs from '../configs/env.config.js';

const { JWT_SECRET_KEY, JWT_LIFE_TIME } = envs;

const ALGORITHM = 'HS256';

export const generateToken = (data = {}) => {
  const token = jwt.sign(data, JWT_SECRET_KEY, {
    algorithm: ALGORITHM,
    expiresIn: JWT_LIFE_TIME,
  });

  return token;
};

export const decodeToken = (token) => {
  const decodedData = jwt.verify(token, JWT_SECRET_KEY);

  return decodedData;
};
