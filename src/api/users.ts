import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { CreateUserRequest, User } from '../types';
import { addUser, getAllUsers, getUser, updateUser, deleteUser } from '../data/store';
import { authenticate, requireRole } from '../auth/middleware';

const router = Router();

// TODO: Add input validation for email format and required fields
export function createUser(data: CreateUserRequest): User {
  const user: User = {
    id: uuidv4(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role || 'user',
    createdAt: new Date(),
  };
  addUser(user);
  return user;
}

router.get('/', (_req: Request, res: Response) => {
  const users = getAllUsers();
  res.json(users);
});

router.get('/:id', (req: Request, res: Response) => {
  const user = getUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json(user);
});

router.post('/', (req: Request, res: Response) => {
  const { name, email, password } = req.body as CreateUserRequest;
  const user = createUser({ name, email, password });
  res.status(201).json(user);
});

router.put('/:id', authenticate, requireRole('admin'), (req: Request, res: Response) => {
  const updated = updateUser(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json(updated);
});

// FIXME: Should verify user exists before attempting deletion
router.delete('/:id', authenticate, requireRole('admin'), (req: Request, res: Response) => {
  deleteUser(req.params.id);
  res.status(204).send();
});

export default router;
