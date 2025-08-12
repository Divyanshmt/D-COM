import 'dotenv/config';

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PORT = parseInt(process.env.PORT || '4000', 10);
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/local_chat';
export const JWT_SECRET = process.env.JWT_SECRET || 'please-change-this-secret';
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
export const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);

export const isProduction = NODE_ENV === 'production';

