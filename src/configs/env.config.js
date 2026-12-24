import dotenv from 'dotenv';

dotenv.config();

const envs = {
  PORT: process.env.PORT,

  JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
  JWT_LIFE_TIME: process.env.JWT_LIFE_TIME,
};

export default envs;
