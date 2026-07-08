import { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, TokenPayload } from './jwt';

describe('JWT Utilities', () => {
  const payload: TokenPayload = {
    userId: 'user-uuid-1234',
    email: 'student@test.com',
    role: 'STUDENT',
  };

  it('should sign and verify an access token successfully', () => {
    const token = signAccessToken(payload);
    expect(token).toBeDefined();

    const decoded = verifyAccessToken(token);
    expect(decoded).toBeDefined();
    expect(decoded?.userId).toBe(payload.userId);
    expect(decoded?.email).toBe(payload.email);
    expect(decoded?.role).toBe(payload.role);
  });

  it('should sign and verify a refresh token successfully', () => {
    const token = signRefreshToken(payload);
    expect(token).toBeDefined();

    const decoded = verifyRefreshToken(token);
    expect(decoded).toBeDefined();
    expect(decoded?.userId).toBe(payload.userId);
    expect(decoded?.email).toBe(payload.email);
    expect(decoded?.role).toBe(payload.role);
  });

  it('should return null when verifying an invalid token', () => {
    const decoded = verifyAccessToken('invalid.jwt.token');
    expect(decoded).toBeNull();
  });
});
