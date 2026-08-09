import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
const sign = (user, expiresIn) => jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn });
export const createTokenPair = (user) => ({ accessToken: sign(user, '15m'), refreshToken: sign(user, '7d') });
