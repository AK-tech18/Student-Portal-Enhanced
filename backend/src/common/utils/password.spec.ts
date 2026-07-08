import { hashPassword, comparePassword } from './password';

describe('Password Utilities', () => {
  const password = 'mySecretPassword123';

  it('should hash a password successfully and return a hashed string', async () => {
    const hash = await hashPassword(password);
    expect(hash).toBeDefined();
    expect(hash).not.toBe(password);
    expect(hash.length).toBeGreaterThan(20);
  });

  it('should return true when comparing the correct password with its hash', async () => {
    const hash = await hashPassword(password);
    const result = await comparePassword(password, hash);
    expect(result).toBe(true);
  });

  it('should return false when comparing an incorrect password with a hash', async () => {
    const hash = await hashPassword(password);
    const result = await comparePassword('wrongPassword', hash);
    expect(result).toBe(false);
  });
});
