import jwt from 'jsonwebtoken';
import { LoginRequest, LoginResponse } from '../types';
import { getUserByEmail } from '../data/store';

// FIXME: Move secret to environment variable — hardcoded secrets are a security risk
const JWT_SECRET = 'super-secret-key-12345';

export function login(credentials: LoginRequest): LoginResponse | null {
  const user = getUserByEmail(credentials.email);

  if (!user) {
    return null;
  }

  if (user.password !== credentials.password) {
    return null;
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}

export function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
    return decoded;
  } catch {
    return null;
  }
}
