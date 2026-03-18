import { describe, it, expect, beforeEach } from 'vitest';
import { createUser } from '../src/api/users';
import { getUser, getAllUsers, clearUsers } from '../src/data/store';

describe('User API', () => {
  beforeEach(() => {
    clearUsers();
  });

  it('should create a new user', () => {
    const user = createUser({
      name: 'Alice',
      email: 'alice@example.com',
      password: 'password123',
    });

    expect(user).toBeDefined();
    expect(user.name).toBe('Alice');
    expect(user.email).toBe('alice@example.com');
    expect(user.id).toBeDefined();
  });

  it('should store the user in the data store', () => {
    const user = createUser({
      name: 'Bob',
      email: 'bob@example.com',
      password: 'secret',
    });

    const stored = getUser(user.id);
    expect(stored).toBeDefined();
    expect(stored!.name).toBe('Bob');
  });

  it('should retrieve a user by ID', () => {
    const user = createUser({
      name: 'Charlie',
      email: 'charlie@example.com',
      password: 'pass',
    });

    const found = getUser(user.id);
    expect(found).toBeDefined();
    expect(found!.email).toBe('charlie@example.com');
  });

  it('should return undefined for non-existent user', () => {
    const found = getUser('non-existent-id');
    expect(found).toBeUndefined();
  });

  it('should list all users', () => {
    createUser({ name: 'User1', email: 'u1@example.com', password: 'p1' });
    createUser({ name: 'User2', email: 'u2@example.com', password: 'p2' });

    const users = getAllUsers();
    expect(users).toHaveLength(2);
  });
});
