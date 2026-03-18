import { describe, it, expect, beforeEach } from 'vitest';
import { login } from '../src/auth/login';
import { createUser } from '../src/api/users';
import { clearUsers } from '../src/data/store';

describe('Auth', () => {
  beforeEach(() => {
    clearUsers();
    createUser({
      name: 'Test User',
      email: 'test@example.com',
      password: 'correctpassword',
    });
  });

  it('should return a token for valid credentials', () => {
    const result = login({
      email: 'test@example.com',
      password: 'correctpassword',
    });

    expect(result).toBeDefined();
    expect(result!.token).toBeDefined();
    expect(result!.user.email).toBe('test@example.com');
  });

  it('should return null for wrong password', () => {
    const result = login({
      email: 'test@example.com',
      password: 'wrongpassword',
    });

    expect(result).toBeNull();
  });

  it('should return null for unknown email', () => {
    const result = login({
      email: 'unknown@example.com',
      password: 'anypassword',
    });

    expect(result).toBeNull();
  });
});
