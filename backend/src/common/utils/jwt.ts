import jwt from 'jsonwebtoken';
import { env } from '../../config/env';

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * Signs an access token for a user.
 * @param payload The token payload.
 * @returns The signed JWT string.
 */
export const signAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRY as any,
  });
};

/**
 * Signs a refresh token for a user.
 * @param payload The token payload.
 * @returns The signed JWT string.
 */
export const signRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(
    { ...payload, nonce: Math.random().toString(36).substring(2, 15) },
    env.JWT_REFRESH_SECRET,
    {
      expiresIn: env.JWT_REFRESH_EXPIRY as any,
    }
  );
};

/**
 * Verifies an access token.
 * @param token The JWT access token.
 * @returns The decoded payload, or null if invalid.
 */
export const verifyAccessToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.JWT_ACCESS_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
};

/**
 * Verifies a refresh token.
 * @param token The JWT refresh token.
 * @returns The decoded payload, or null if invalid.
 */
export const verifyRefreshToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
};
