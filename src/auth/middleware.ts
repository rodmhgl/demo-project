import { Request, Response, NextFunction } from 'express';
import { verifyToken } from './login';
import { Role } from '../types';

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header) {
    res.status(401).json({ error: 'No authorization header' });
    return;
  }

  const token = header.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    res.status(401).json({ error: 'Invalid token' });
    return;
  }

  (req as any).userId = decoded.userId;
  next();
}

export function requireRole(role: Role) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = (req as any).userId;

    if (!userId) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    const { getUser } = await import('../data/store');
    const user = getUser(userId);

    if (!user || user.role !== role) {
      res.status(403).json({ error: 'Insufficient permissions' });
      return;
    }

    next();
  };
}
