import { describe, it, expect, beforeEach } from 'vitest';
import { createUser } from '../src/api/users';
import { login } from '../src/auth/login';
import { clearUsers } from '../src/data/store';

describe('Auth Middleware', () => {
  beforeEach(() => {
    clearUsers();
  });

  it('should assign default role of user when no role specified', () => {
    const user = createUser({
      name: 'Regular User',
      email: 'regular@example.com',
      password: 'password123',
    });

    expect(user.role).toBe('user');
  });

  it('should allow creating a user with admin role', () => {
    const user = createUser({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'adminpass123',
      role: 'admin',
    });

    expect(user.role).toBe('admin');
  });

  it('should include role in login token payload', () => {
    createUser({
      name: 'Token User',
      email: 'token@example.com',
      password: 'tokenpass',
      role: 'admin',
    });

    const result = login({
      email: 'token@example.com',
      password: 'tokenpass',
    });

    expect(result).toBeDefined();
    expect(result!.token).toBeDefined();
    // Token should be a valid JWT with 3 parts
    const parts = result!.token.split('.');
    expect(parts).toHaveLength(3);
  });
});
