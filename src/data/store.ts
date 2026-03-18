import { User } from '../types';

// TODO: Replace in-memory store with a proper database
const users = new Map<string, User>();

export function addUser(user: User): void {
  users.set(user.id, user);
}

export function getUser(id: string): User | undefined {
  return users.get(id);
}

export function getUserByEmail(email: string): User | undefined {
  return Array.from(users.values()).find((user) => user.email === email);
}

export function getAllUsers(): User[] {
  return Array.from(users.values());
}

export function updateUser(id: string, updates: Partial<User>): User | undefined {
  const user = users.get(id);
  if (!user) return undefined;
  const updated = { ...user, ...updates };
  users.set(id, updated);
  return updated;
}

export function deleteUser(id: string): boolean {
  return users.delete(id);
}

export function clearUsers(): void {
  users.clear();
}
